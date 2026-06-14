from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Permite peticiones desde React (localhost:3000)

@app.route('/api/saludo', methods=['POST'])
def saludar():
    data = request.get_json()
    nombre = data.get('nombre', 'invitado')
    print(nombre)
    return jsonify({'mensaje': f'Hola, {nombre} desde Flask!'})

if __name__ == '__main__':
    app.run(debug=True)
