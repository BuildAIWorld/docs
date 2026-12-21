# 仓库自动化

[工作流](workflows/README.md)只使用只读权限，不配置钱包、部署或跨仓密钥。

在仓库根执行 `python3 .github/check-links.py`，校验纳入 Git 或等待提交的文档、目录指南和内部链接，不发起外部访问。
