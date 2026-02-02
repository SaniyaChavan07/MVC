
from flask import Blueprint, request, jsonify
from ..models.student import Student
from ..extensions import db

student_bp = Blueprint("students", __name__)

@student_bp.route("", methods=["POST"])
def create_student():
    data = request.json
    student = Student(name=data["name"], email=data["email"])
    db.session.add(student)
    db.session.commit()
    return jsonify({"id": student.id}), 201

@student_bp.route("", methods=["GET"])
def get_students():
    page = int(request.args.get("page", 1))
    per_page = int(request.args.get("per_page", 5))
    search = request.args.get("search", "")
    sort_by = request.args.get("sort_by", "id")
    order = request.args.get("order", "asc")

    query = Student.query

    if search:
        query = query.filter(Student.name.ilike(f"%{search}%"))

    sort_column = getattr(Student, sort_by, Student.id)
    query = query.order_by(sort_column.desc() if order == "desc" else sort_column.asc())

    pagination = query.paginate(page=page, per_page=per_page)

    return jsonify({
        "students": [{"id": s.id, "name": s.name, "email": s.email} for s in pagination.items],
        "total": pagination.total,
        "pages": pagination.pages,
        "current_page": page
    })

@student_bp.route("/<int:id>", methods=["PUT"])
def update_student(id):
    student = Student.query.get_or_404(id)
    data = request.json
    student.name = data["name"]
    student.email = data["email"]
    db.session.commit()
    return jsonify({"message": "Updated"})

@student_bp.route("/<int:id>", methods=["DELETE"])
def delete_student(id):
    student = Student.query.get_or_404(id)
    db.session.delete(student)
    db.session.commit()
    return jsonify({"message": "Deleted"})
