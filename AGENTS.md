# Quy tắc làm việc trong DreamTrip

## Tự động commit

- Sau mỗi thay đổi hoặc nhóm thay đổi cùng mục đích đã hoàn tất, tự động tạo một Git commit trước khi kết thúc công việc; không cần hỏi lại người dùng.
- Kiểm tra `git status` và `git diff` trước khi sửa và trước khi commit. Chỉ stage các file hoặc phần thay đổi thuộc công việc vừa thực hiện; không đưa thay đổi có sẵn của người dùng vào commit nếu chưa được yêu cầu.
- Chạy các kiểm tra phù hợp với thay đổi trước khi commit. Nếu kiểm tra thất bại, sửa lỗi thuộc phạm vi công việc; nếu bị chặn, báo rõ và không commit công việc chưa hoàn tất.
- Viết commit message rõ ràng theo mẫu `<type>(<scope>): <mô tả cụ thể>`, dùng các loại như `feat`, `fix`, `refactor`, `style`, `docs`, `chore`. Có thể bỏ scope nếu không cần thiết.
- Mô tả phải nêu thay đổi thực tế; tránh các message chung chung như `update`, `fix bug`, `changes`. Ví dụ: `fix(deps): align esbuild version with Vite requirements`.
- Với thay đổi phức tạp, thêm phần nội dung commit giải thích lý do và cách kiểm tra.
- Không tạo commit rỗng, không tự amend commit cũ, không tự push lên GitHub trừ khi người dùng yêu cầu.
- Khi kết thúc, báo ngắn gọn mã commit, message và kết quả kiểm tra. Nếu không thể commit, báo nguyên nhân.
