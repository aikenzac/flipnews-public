import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Auth Utilities', () => {

    // Mocking bcrypt and jwt would be ideal, but for integration/unit mix we can test actual logic if low cost

    it('should hash password', async () => {
        const pwd = "password123";
        const hash = await bcrypt.hash(pwd, 10);
        expect(hash).not.toBe(pwd);
        const match = await bcrypt.compare(pwd, hash);
        expect(match).toBe(true);
    });

    it('should sign and verify token', () => {
        const secret = "testsecret";
        const payload = { id: 123, role: "USER" };
        const token = jwt.sign(payload, secret);

        const decoded: any = jwt.verify(token, secret);
        expect(decoded.id).toBe(123);
        expect(decoded.role).toBe("USER");
    });

});
