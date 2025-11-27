import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3NzFkMDBhMjU0MGYzNzA1NWYwMzI3MSIsImlhdCI6MTczNTgyNjkyNSwiZXhwIjoxNzM1ODMwNTI1fQ.UDStVJYm_Fj7jQa9w_YtPyByCm2OSK3dbZICzQJbNUs"; // Token body'den alınacak

    if (!token) {
        console.log("Token bulunamadı.");
        return res.status(401).json({ success: false, message: "Token eksik." });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id; // Token'den userId al ve body'ye ekle
        next();
    } catch (error) {
        console.error("Token doğrulama hatası:", error);
        res.status(401).json({ success: false, message: "Geçersiz veya süresi dolmuş token." });
    }
};

export default authMiddleware;
