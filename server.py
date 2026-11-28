from flask import Flask, request, render_template
from utils.email import send_verification_email

app = Flask(__name__)

@app.route('/register', methods=['POST'])
def register():
    email = request.form['email']
    send_verification_email(email)
    return render_template('verify.html')

if __name__ == '__main__':
    app.run(debug=True)
