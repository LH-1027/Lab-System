package com.cyl.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

public class JwtUtil {

    // 密钥字符串长度必须 >= 32 字符
    private static final String SECRET_STR = "com-cyl-lab-system-very-secure-secret-key-2024-lucky-888";

    private static final SecretKey KEY = Keys.hmacShaKeyFor(SECRET_STR.getBytes(StandardCharsets.UTF_8));

    // 有效期：24小时
    private static final long EXPIRATION = 24 * 60 * 60 * 1000;

    /**
     * 生成 JWT Token
     */
    public static String createToken(Map<String, Object> claims) {
        return Jwts.builder()
                .claims(claims)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(KEY)
                .compact();
    }

    /**
     * 解析并验证 Token
     */
    public static Claims parseToken(String token) {
        try {
            return Jwts.parser()
                    .verifyWith(KEY)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch (io.jsonwebtoken.ExpiredJwtException e) {
            System.err.println("JWT 已过期: " + e.getMessage());
        } catch (io.jsonwebtoken.security.SignatureException e) {
            System.err.println("JWT 签名错误（密钥不匹配）: " + e.getMessage());
        } catch (Exception e) {
            System.err.println("JWT 解析失败: " + e.getMessage());
        }
        return null;
    }
}