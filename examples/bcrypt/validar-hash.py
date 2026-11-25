import bcrypt

hash_bcrypt = b"$2b$15$FDEyCmYj3eI.U8O3PHgdmOvQVghJ/jBEyjE1qZtgA9dBTNuqdZQIO"
senha = b"123456"

e_valido = bcrypt.checkpw(senha, hash_bcrypt)
print("Senha válida:", e_valido)