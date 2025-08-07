from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson.objectid import ObjectId
from extensions import mongo
from datetime import datetime
import pytz

notes_bp = Blueprint("notes", __name__)

@notes_bp.route('/notes', methods=['POST'])
@jwt_required()
def create_note():
    user_id = get_jwt_identity()
    notes = mongo.db.notes
    data = request.json

    title = data.get('title')
    content = data.get('content')
    if not title or not content:
        return jsonify({"msg": "Title and content are required"}), 400

    created_at = datetime.now(pytz.timezone("Asia/Kolkata")).isoformat()

    notes.insert_one({
        'user_id': user_id,
        'title': title.strip(),
        'content': content.strip(),
        'createdAt': created_at  # ISO8601 string with +05:30 offset
    })
    return jsonify({"msg": "Note added"}), 201

@notes_bp.route('/notes', methods=['GET'])
@jwt_required()
def get_notes():
    user_id = get_jwt_identity()
    notes = mongo.db.notes
    user_notes = notes.find({'user_id': user_id})
    result = []

    for note in user_notes:
        result.append({
            'id': str(note['_id']),
            'title': note.get('title', ''),
            'content': note.get('content', ''),
            'createdAt': note.get('createdAt')  # ISO8601 string
        })

    return jsonify(result), 200

@notes_bp.route('/notes/<id>', methods=['DELETE'])
@jwt_required()
def delete_note(id):
    notes = mongo.db.notes
    result = notes.delete_one({'_id': ObjectId(id)})

    if result.deleted_count == 0:
        return jsonify({"msg": "Note not found"}), 404

    return jsonify({"msg": "Note deleted"}), 200

@notes_bp.route('/notes/<id>', methods=['PUT'])
@jwt_required()
def update_note(id):
    notes = mongo.db.notes
    data = request.json

    title = data.get('title')
    content = data.get('content')
    if not title or not content:
        return jsonify({"msg": "Title and content are required"}), 400

    result = notes.update_one(
        {'_id': ObjectId(id)},
        {'$set': {'title': title.strip(), 'content': content.strip()}}
    )

    if result.matched_count == 0:
        return jsonify({"msg": "Note not found"}), 404

    return jsonify({"msg": "Note updated"}), 200