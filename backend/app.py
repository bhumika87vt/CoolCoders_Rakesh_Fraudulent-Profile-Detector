from flask import Flask, request, jsonify, session
from flask_cors import CORS
import MySQLdb.cursors
from werkzeug.security import generate_password_hash, check_password_hash
from db_config import init_db
from models import create_tables
import time
import random

app = Flask(__name__)
app.secret_key = 'fraud_detector_secret_key_2024'
CORS(app, supports_credentials=True)
mysql = init_db(app)

with app.app_context():
    create_tables(mysql)

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    username, email, password = data['username'], data['email'], data['password']
    
    
    if not username or not email or not password:
        return jsonify({'message': 'All fields are required!'}), 400
    
    if len(password) < 6:
        return jsonify({'message': 'Password must be at least 6 characters!'}), 400
    
    hashed = generate_password_hash(password)
    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    
    try:
        cur.execute('SELECT * FROM users WHERE username=%s OR email=%s', (username, email))
        if cur.fetchone():
            return jsonify({'message': 'Username or Email already exists!'}), 400
        
        cur.execute('INSERT INTO users (username, email, password) VALUES (%s, %s, %s)', (username, email, hashed))
        mysql.connection.commit()
        
        
        time.sleep(1)
        
        return jsonify({
            'message': 'User registered successfully!',
            'success': True
        })
    except Exception as e:
        return jsonify({'message': 'Registration failed!'}), 500

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username, password = data['username'], data['password']
    
    if not username or not password:
        return jsonify({'message': 'Username and password are required!'}), 400
    
    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    
    try:
        cur.execute('SELECT * FROM users WHERE username=%s', (username,))
        user = cur.fetchone()
        
        
        time.sleep(1)
        
        if user and check_password_hash(user['password'], password):
            session['user_id'] = user['id']
            session['username'] = user['username']
            
            return jsonify({
                'message': 'Login successful!',
                'username': user['username'],
                'success': True
            })
        else:
            return jsonify({'message': 'Invalid username or password!'}), 401
    except Exception as e:
        return jsonify({'message': 'Login failed!'}), 500

@app.route('/api/profilecheck', methods=['POST'])
def profilecheck():
    username = request.json['username']
    
    if not username:
        return jsonify({'error': 'Username is required!'}), 400
    
    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    
    try:
        cur.execute('SELECT * FROM users WHERE username=%s', (username,))
        user = cur.fetchone()
        
        if not user:
            return jsonify({'error': 'User not found!'}), 404
        
        cur.execute('SELECT * FROM posts WHERE user_id=%s', (user['id'],))
        posts = cur.fetchall()
        
        time.sleep(2)
        
        total_posts = len(posts)
        spam_keywords = ['buy now', 'promo', 'discount', 'click', 'limited time', 'offer', 'free', 'win', 'prize']
        spam_count = sum(any(kw in (p['content'] or "").lower() for kw in spam_keywords) for p in posts)
        
        followers = random.randint(50, 1000)
        following = random.randint(50, 2000)
        likes = random.randint(100, 5000)
        
        risk_score = 0
        reasons = []
        
        if spam_count >= 3:
            risk_score += 40
            reasons.append(f"High spam content detected ({spam_count} posts with promotional content)")
        elif spam_count >= 1:
            risk_score += 20
            reasons.append(f"Some promotional content found ({spam_count} posts)")
        
        if total_posts > 100:
            risk_score += 30
            reasons.append("Very high posting frequency detected")
        elif total_posts > 50:
            risk_score += 15
            reasons.append("High posting frequency")
        
        if following > followers * 5:
            risk_score += 25
            reasons.append("Following count significantly higher than followers")
        
        if likes > followers * 100:
            risk_score += 20
            reasons.append("Unusually high engagement ratio")
        
        
        if risk_score >= 60:
            risk = "High"
            risk_color = "#ef4444"
        elif risk_score >= 30:
            risk = "Medium"
            risk_color = "#f59e0b"
        else:
            risk = "Low"
            risk_color = "#10b981"
        
        if not reasons:
            reasons.append("No clear signs of suspicious activity detected")
        
        return jsonify({
            "username": username,
            "followers": followers,
            "following": following,
            "likes": likes,
            "total_posts": total_posts,
            "spam_posts": spam_count,
            "distribution": [
                {"risk": "High Risk", "value": risk_score if risk == "High" else 0, "color": "#ef4444"},
                {"risk": "Medium Risk", "value": risk_score if risk == "Medium" else max(0, risk_score - 30), "color": "#f59e0b"},
                {"risk": "Low Risk", "value": 100 - risk_score, "color": "#10b981"}
            ],
            "risk": risk,
            "risk_score": risk_score,
            "risk_color": risk_color,
            "analysis": reasons,
            "confidence": max(10, 100 - risk_score)
        })
        
    except Exception as e:
        return jsonify({'error': 'Analysis failed!'}), 500

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'message': 'Logged out successfully!'})

@app.route('/api/user', methods=['GET'])
def get_user():
    if 'user_id' in session:
        return jsonify({
            'username': session.get('username'),
            'logged_in': True
        })
    return jsonify({'logged_in': False})

@app.route('/')
def home():
    return jsonify({
        "message": "Fraudulent Profile Detector API",
        "status": "running",
        "version": "1.0"
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)