
from flask import Flask
from .config import Config
from .extensions import db
from .controllers.student_controller import student_bp
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)
    db.init_app(app)
    app.register_blueprint(student_bp, url_prefix="/api/students")

    with app.app_context():
        db.create_all()

    return app
