package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"golang.org/x/crypto/bcrypt"
)

var users = make(map[string]User)

type SessionToken struct {
	SessionID int   `json:"session_id"`
	Expires   int64 `json:"expires"`
}

func hashPassword(password string) ([]byte, error) {
	return bcrypt.GenerateFromPassword([]byte(password), 10)
}

func verifyPassword(hash, pass string) error {
	return bcrypt.CompareHashAndPassword([]byte(hash), []byte(pass))
}

var cnt = 0

func registerHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == http.MethodOptions {
		return
	}

	var loginInfo LoginInfo
	json.NewDecoder(r.Body).Decode(&loginInfo)
	fmt.Println(loginInfo)

	hash, _ := hashPassword(loginInfo.Password)
	username := loginInfo.Username

	users[username] = User{Username: loginInfo.Username, HashedPassword: string(hash), Job: loginInfo.Job, Email: loginInfo.Email}
	json.NewEncoder(w).Encode(map[string]string{
		"message": "registered, you're in",
	})
}

func loginHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Access-Control-Allow-Credentials", "true")
	if r.Method == http.MethodOptions {
		return
	}

	var loginInfo LoginInfo
	json.NewDecoder(r.Body).Decode(&loginInfo)

	fmt.Println(loginInfo)

	username := loginInfo.Username

	if err := verifyPassword(users[username].HashedPassword, loginInfo.Password); err != nil {
		json.NewEncoder(w).Encode(map[string]string{
			"message": "password galat hai lakshman",
		})
		return
	}

	json.NewEncoder(w).Encode(map[string]string{
		"message": "logged in",
	})
}

func handleProtected(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	expires, err := r.Cookie("expires")
	if err != nil {
		json.NewEncoder(w).Encode(map[string]string{
			"message": "no cookie",
		})
		return
	}

	expiryTime, _ := strconv.ParseInt(expires.Value, 10, 64)
	if expiryTime < time.Now().Unix() {
		json.NewEncoder(w).Encode(map[string]string{
			"message": "nahi rahe",
		})
		return
	}
	json.NewEncoder(w).Encode(map[string]string{
		"message": "it works, you're in",
	})

}

type LoginInfo struct {
	Username string `json:"username"`
	Email    string `json:"email"`
	Job      string `json:"job"`
	Password string `json:"password"`
}

type User struct {
	Username       string
	HashedPassword string
	Job            string
	Email          string
}

func main() {
	http.HandleFunc("/login", loginHandler)
	http.HandleFunc("/register", registerHandler)
	http.HandleFunc("/protected", handleProtected)

	fmt.Println("running on 8082")
	http.ListenAndServe(":8082", nil)
}
