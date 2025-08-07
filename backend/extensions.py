from flask_bcrypt import Bcrypt
from flask_pymongo import PyMongo
from flask_jwt_extended import JWTManager

bcrypt = Bcrypt()
mongo = PyMongo()
jwt = JWTManager()