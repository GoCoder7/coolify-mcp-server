#!/bin/bash

# Docker 상태 확인 및 대기 스크립트

echo "🐳 Docker 상태 확인 중..."

# Docker Desktop 실행 여부 확인
if ! docker system info > /dev/null 2>&1; then
    echo "❌ Docker Desktop이 실행되지 않았습니다."
    echo ""
    echo "📋 수동 실행 방법:"
    echo "   1. Spotlight에서 'Docker Desktop' 검색 후 실행"
    echo "   2. 또는 Applications/Docker.app을 더블클릭"
    echo "   3. Docker Desktop이 시작될 때까지 기다림 (보통 30-60초)"
    echo ""
    echo "🔄 Docker Desktop 시작을 기다리는 중..."
    
    # Docker Desktop 시작 대기 (최대 3분)
    for i in {1..36}; do
        if docker system info > /dev/null 2>&1; then
            echo "✅ Docker Desktop이 시작되었습니다!"
            break
        fi
        echo "   대기 중... ($i/36) - Docker Desktop을 수동으로 시작해주세요"
        sleep 5
    done
    
    # 마지막 확인
    if ! docker system info > /dev/null 2>&1; then
        echo "❌ Docker Desktop이 시작되지 않았습니다."
        echo "수동으로 Docker Desktop을 시작한 후 다시 시도해주세요."
        exit 1
    fi
fi

echo "✅ Docker Desktop이 실행 중입니다."
echo "메모리 할당: $(docker system info 2>/dev/null | grep 'Total Memory' || echo '확인 불가')"
echo ""
echo "이제 setup.sh를 다시 실행할 수 있습니다:"
echo "   ./setup.sh"
