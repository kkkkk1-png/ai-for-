# 풀이 검증 노트
한 명의 전공 학생을 위한 이미지 기반 풀이 검증 에이전트. 개인 정보나 인터뷰 원본은 저장소에 포함하지 않습니다.

## GitHub 및 Cloudflare Pages 배포
1. ZIP 압축을 풀고 기존 저장소의 새 브랜치에 `public`, `functions`, `wrangler.toml`, `README.md`를 업로드합니다. 폴더 구조를 유지하세요. 검토 후 main으로 병합하거나 해당 브랜치를 배포 대상으로 선택합니다.
2. Cloudflare Dashboard → Workers & Pages → Create application → Pages로 계속 → Import existing Git repository. GitHub 저장소 선택.
3. 프로젝트 이름 engineering-study-agent (이미 사용 중이면 wrangler.toml의 name도 변경), Production branch는 코드를 반영한 브랜치, Framework preset None, Build command 비움, Build output directory public, Root directory 기본값. Deploy.
4. 프로젝트 Settings → Bindings에서 Workers AI 바인딩 이름 AI 확인. 없으면 추가. Settings → Variables and Secrets → AGENT_PASSWORD를 Secret(Encrypt)으로 등록. 친구와 공유할 충분히 긴 영문·숫자 암호를 사용. 선택적으로 AI_MODEL에 다른 호환 모델 ID를 지정.
5. 재배포 후 pages.dev 주소 접속. 암호가 없거나 틀리면 분석 API는 작동하지 않습니다. 화면 자체는 공개 주소에서 열릴 수 있으므로 완전 비공개 접속은 Cloudflare Access 등 별도 설정이 필요합니다.

## 기능과 한계
사진 1장 + 풀이 최대 3장; 모바일 카메라 및 갤러리, 브라우저 메모리 안에서만 대화 유지. Cloudflare Workers AI Gemma 4에 사진을 직접 전달. 1차 조건 및 풀이 인식 후 2차 원본 대조 및 독립 풀이. 코드 검산 범위: 3차원 벡터 외적, 내적, 크기, 덧셈, 뺄셈. 전체 평형방정식 자동 풀이 엔진 및 3D 복원은 미구현. 판독이 불명확하면 질문으로 중단. 모델의 인식 및 수학 추론 정확도는 실제 문제로 검증 필요. 사용량 및 요금은 Cloudflare 계정 플랜에 따름. 앱은 사진을 DB에 저장하지 않으며 입력을 직접 로깅하지 않음.

## 테스트
Node 22에서 `node --experimental-default-type=module --test tests/agent.test.mjs`. 가짜 AI 응답은 테스트에서만 사용. 배포 및 실제 AI 추론은 Cloudflare에서 별도 확인.
