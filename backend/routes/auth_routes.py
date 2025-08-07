from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from datetime import timedelta
from bson import ObjectId
from extensions import mongo, bcrypt

auth_bp = Blueprint("auth", __name__)

@auth_bp.route('/signup', methods=['POST'])
def signup():
    data = request.json
    users = mongo.db.users   # ✅ Moved here
    hashed_pw = bcrypt.generate_password_hash(data['password']).decode('utf-8')
    if users.find_one({'email': data['email']}):
        return jsonify({"msg": "Email already registered"}), 400
    users.insert_one({'email': data['email'], 'password': hashed_pw})
    return jsonify({"msg": "User registered"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    users = mongo.db.users   # ✅ Moved here
    user = users.find_one({'email': data['email']})
    if user and bcrypt.check_password_hash(user['password'], data['password']):
        token = create_access_token(identity=str(user['_id']), expires_delta=timedelta(days=1))
        return jsonify(access_token=token)
    return jsonify({"msg": "Invalid credentials"}), 401