# 仓库自动化

[工作流](workflows/README.md)默认只读，仅 Pages 部署任务取得发布与 OIDC 权限。不配置钱包或跨仓密钥。

在仓库根执行 `python3 .github/check-links.py`，校验纳入 Git 或等待提交的文档、目录指南和内部链接，不发起外部访问。
