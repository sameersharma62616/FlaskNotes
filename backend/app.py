# import os
# from flask import Flask
# from flask_cors import CORS
# from extensions import bcrypt, mongo, jwt
# from routes.auth_routes import auth_bp
# from routes.notes_routes import notes_bp
# from dotenv import load_dotenv

# load_dotenv()

# def create_app():
#     app = Flask(__name__)
#     app.config['JWT_SECRET_KEY'] = 'FLASK_SECRET_KEY'
#     app.config["MONGO_URI"] = os.getenv("MONGO_URI")

#     CORS(app)
#     bcrypt.init_app(app)
#     mongo.init_app(app)
#     jwt.init_app(app)

#     # Register Blueprints
#     app.register_blueprint(auth_bp)
#     app.register_blueprint(notes_bp)

#     return app

# # Only run when this file is run directly
# if __name__ == "__main__":
#     app = create_app()
#     app.run(debug=True)


import os
from flask import Flask
from flask_cors import CORS
from extensions import bcrypt, mongo, jwt
from routes.auth_routes import auth_bp
from routes.notes_routes import notes_bp
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config['JWT_SECRET_KEY'] = 'FLASK_SECRET_KEY'
    app.config["MONGO_URI"] = os.getenv("MONGO_URI")

    CORS(app)
    bcrypt.init_app(app)
    mongo.init_app(app)
    jwt.init_app(app)

    # Register Blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(notes_bp)

    return app

# 🔥 Yeh line important hai: Gunicorn ke liye global app instance
app = create_app()

# ✅ Yeh sirf local development ke liye chalega
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))  # <-- Define port yahan
    app.run(host="0.0.0.0", port=port, debug=True)