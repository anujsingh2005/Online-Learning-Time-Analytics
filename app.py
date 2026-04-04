from flask import Flask
from routes.api import api

from flask_cors import CORS   # 👈 added

app = Flask(__name__)
CORS(app)   # 👈 added

app.register_blueprint(api,url_prefix='/api')

@app.route('/')
def hello_world():  # put application's code here
    return 'Hello World!'


if __name__ == '__main__':
    app.run()
