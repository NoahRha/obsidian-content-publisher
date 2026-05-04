# Obsidian Content Publisher

옵시디언 마크다운 파일을 AI로 변환하여 블로그와 유튜브에 발행하는 플러그인입니다.

## 기능

- 🤖 **AI 모델 지원:** GPT, Gemini, Claude, GLM
- 📝 **블로그 생성:** 마크다운 → 블로그 포스트 변환
- 🚀 **블로그 발행:** WordPress, GitHub
- 🎬 **유튜브 스크립트:** 마크다운 → 유튜브 숏츠 스크립트 생성
- 📺 **유튜브 업로드:** YouTube Data API v3

## 설치 방법

### BRAT를 통한 설치 (권장)

1. Obsidian에서 **BRAT** 플러그인 설치 (설정 → 커뮤니티 플러그인 → BRAT)
2. `Cmd+Shift+P` → **BRAT: Add a beta plugin for testing** 선택
3. 다음 URL 입력:
   ```
   https://github.com/NoahRha/obsidian-content-publisher
   ```
4. 설정 → BRAT 플러그인 → **Check for updates and install** 클릭
5. 설치 후 **Content Publisher** 플러그인 활성화

### 수동 설치

1. [릴리즈](https://github.com/NoahRha/obsidian-content-publisher/releases)에서 최신 버전 다운로드
2. Obsidian의 `.obsidian/plugins/obsidian-content-publisher/` 폴더에 압축 해제
3. Obsidian 설정 → 커뮤니티 플러그인 → Content Publisher 활성화

## 사용 방법

1. **설정:** 우측 상단 전송 아이콘 클릭 → Content Publisher → API 키 및 플랫폼 설정
2. **파일 선택:** Ribbon 아이콘 또는 `Cmd+Shift+P` → `Content Publisher: Publish to Blog & YouTube`
3. **AI 모델 선택:** 원하는 AI 모델 선택 (GPT, Gemini, Claude, GLM)
4. **발행 대상 선택:** WordPress, GitHub, YouTube 중 선택
5. **발행:** 발행 버튼 클릭

## 설정

### AI 모델

- **GPT:** OpenAI API Key 필요
- **Gemini:** Google Gemini API Key 필요
- **Claude:** Anthropic API Key 필요
- **GLM:** Zhipu AI API Key 필요

### 블로그 발행

- **WordPress:** WordPress URL, Username, App Password 필요
- **GitHub:** GitHub Token, Repository 필요 (Issue 또는 Gist 선택)

### 유튜브 발행

- **YouTube Client ID, Client Secret:** Google Cloud Console에서 생성
- **Refresh Token:** OAuth 2.0 인증 후 획득 필요

## 개발

```bash
# 의존성 설치
npm install

# 빌드
npm run build

# 개발 모드
npm run dev
```

## 라이선스

MIT

---

저자: Noah Rha
