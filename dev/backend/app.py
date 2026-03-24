import os
from flask import Flask, request, jsonify
from flask_sqlachemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DB_USER = os.getenv("POSTGRES_USER", "postgres")
DB_PASS = os.getenv("POSTGRES_PASSWORD", "postgres")
DB_HOST = os.getenv("POSTGRES_SERVER", "db")
DB_NAME = os.getenv("POSTGRES_DB", "alunos_db")

app.config['SQLALCHEMY_DATABASE_URI'] = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class Aluno(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False), 
    matricula = db.Column(db.String(20), unique=True, nullable=False)
    curso = db.Column(db.String(100), nullable=False)

    def to_dict(self):
        return {"id": self.id, "nome": self.nome, "matricula": self.matricula, "curso": self.curso}

with app.app_context():
    db.create_all()

@app.route('/alunos', methods=['GET'])
def get_alunos():
    alunos = Aluno.query.all()
    return jsonify([aluno.to_dict() for aluno in alunos])

@app.route('/alunos', methods=['POST'])
def create_aluno():
    data = request.json
    novo_aluno = Aluno(nome=data['nome'], matricula=data['matricula'], curso=data['curso'])
    db.session.add(novo_aluno)
    db.session.commit()
    return jsonify(novo_aluno.to_dict()), 201

@app.route('/alunos/<int:id>', methods=['PUT'])
def update_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    data = request.json
    aluno.nome = data.get('nome', aluno.nome)
    aluno.matricula = data.get('matricula', aluno.matricula)
    aluno.curso = data.get('curso', aluno.curso)
    db.session.commit()
    return jsonify(aluno.to_dict())

@app.route('/alunos/<int:id>', methods=['DELETE'])
def delete_aluno(id):
    aluno = Aluno.query.get_or_404(id)
    db.session.delete(aluno)
    db.session.commit()
    return '', 204

if __name__ == '__main__':
    app.run(debug=True, host= '0.0.0.0')