import bcrypt

senha = b"123456"
hash_bcrypt = bcrypt.hashpw(senha, bcrypt.gensalt(rounds=10))
print(hash_bcrypt.decode())