#!/bin/bash

BASE_URL="http://localhost:3000"

echo "Testing GET /health..."
curl -s "$BASE_URL/health" | grep "true" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - Fibonacci..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"fibonacci": 7}' | grep "[0,1,1,2,3,5,8]" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - Prime..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"prime": [2,4,7,9,11]}' | grep "[2,7,11]" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - LCM..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"lcm": [12,18,24]}' | grep "72" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - HCF..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"hcf": [24,36,60]}' | grep "12" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - Invalid Key..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"invalid": 123}' | grep "false" && echo "PASS" || echo "FAIL"

echo "Testing POST /bfhl - Multiple Keys..."
curl -s -X POST "$BASE_URL/bfhl" -H "Content-Type: application/json" -d '{"fibonacci": 5, "prime": [2]}' | grep "false" && echo "PASS" || echo "FAIL"
