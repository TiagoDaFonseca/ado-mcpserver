# Azure DevOps MCP Server - Documentation Index

**Welcome to the Azure DevOps MCP Server!** This project provides AI assistants like Claude Desktop with direct access to your Azure DevOps organization.

## 📚 Documentation Guide

Start here based on your needs:

### 🚀 Just Getting Started?
**→ Start with [QUICKSTART.md](./QUICKSTART.md)** (5 minutes)
- Fastest way to get up and running
- Copy-paste commands
- Quick troubleshooting

### 📖 Need Step-by-Step Instructions?
**→ Read [GETTING_STARTED.md](./GETTING_STARTED.md)** (15 minutes)
- Detailed setup instructions
- Create a Personal Access Token (PAT)
- Claude Desktop configuration for Mac and Windows
- Common issues and solutions

### 🔌 Integrating with Other Tools?
**→ Check [INTEGRATION.md](./INTEGRATION.md)** (10 minutes)
- Claude Desktop setup (macOS & Windows)
- Cline / VS Code extension
- Docker deployment
- Systemd service setup

### 📋 Complete Reference?
**→ See [README.md](./README.md)** (30 minutes)
- Full API documentation
- All available tools with examples
- Security best practices
- Project structure details

### 👀 Project Overview?
**→ Read [SUMMARY.md](./SUMMARY.md)** (10 minutes)
- What's included in this project
- File overview and purposes
- Development guide
- Success indicators

---

## 🎯 Quick Navigation by Task

| Task | Document | Time |
|------|----------|------|
| Get it running NOW | [QUICKSTART.md](./QUICKSTART.md) | 5 min |
| Full setup guide | [GETTING_STARTED.md](./GETTING_STARTED.md) | 15 min |
| Integrate with Claude | [INTEGRATION.md](./INTEGRATION.md) | 10 min |
| Complete API reference | [README.md](./README.md) | 30 min |
| Project overview | [SUMMARY.md](./SUMMARY.md) | 10 min |
| This index | INDEX.md | 2 min |

---

## 🔧 Project Files

```
ado-mcpserver/
├── 📄 Documentation
│   ├── INDEX.md                  ← You are here
│   ├── QUICKSTART.md             ← 5-minute setup
│   ├── GETTING_STARTED.md        ← Full setup guide
│   ├── INTEGRATION.md            ← Client configuration
│   ├── README.md                 ← Complete reference
│   └── SUMMARY.md                ← Project overview
│
├── 💻 Source Code
│   └── src/
│       ├── index.ts              ← MCP server implementation
│       └── azdo-client.ts        ← Azure DevOps API client
│
├── ⚙️ Configuration
│   ├── package.json              ← Dependencies & scripts
│   ├── tsconfig.json             ← TypeScript config
│   ├── .env.example              ← Environment template
│   └── .gitignore                ← Git ignore rules
│
├── 🏗️ Build Output
│   └── dist/                     ← Compiled JavaScript
│
├── 🛠️ Tools
│   ├── setup.sh                  ← Setup helper script
│   └── examples.ts               ← Usage examples
│
└── 📦 Dependencies
    └── node_modules/            ← npm packages
```

---

## ✨ What You Get

✅ **Full MCP Server** - Ready to use with Claude Desktop
✅ **Azure DevOps Integration** - Access to projects, repos, pipelines, work items
✅ **PAT Authentication** - Secure token-based access
✅ **TypeScript** - Full type safety and IDE support
✅ **Comprehensive Docs** - Guides for every use case
✅ **Production Ready** - Error handling, security best practices

---

## 🚀 The 2-Minute Path

1. **Read**: [QUICKSTART.md](./QUICKSTART.md)
2. **Setup**: Follow the 1-minute setup section
3. **Configure**: Create your .env file
4. **Test**: Run `npm start`
5. **Integrate**: Add to Claude Desktop

That's it! You're ready to use Azure DevOps with Claude.

---

## 💡 Common Questions Answered In

**"How do I get started?"**
→ [QUICKSTART.md](./QUICKSTART.md)

**"What's a Personal Access Token?"**
→ [GETTING_STARTED.md](./GETTING_STARTED.md) - Create PAT section

**"How do I set up Claude Desktop?"**
→ [INTEGRATION.md](./INTEGRATION.md) - Claude Desktop section

**"What commands can I use?"**
→ [README.md](./README.md) - Available Tools section

**"How do I extend the server?"**
→ [SUMMARY.md](./SUMMARY.md) - Development section

**"What's included in this project?"**
→ [SUMMARY.md](./SUMMARY.md) - What's Included section

---

## 🔐 Security First

This project follows security best practices:
- Credentials stored in .env (never committed)
- Secure Basic Auth over HTTPS
- No hardcoded secrets
- Environment variables for configuration
- .gitignore configured for sensitive files

**Always:**
- Keep your .env file private
- Rotate PATs regularly
- Use minimal scopes on PAT
- Never share your tokens

---

## 📞 Support & Resources

| Issue | Resource |
|-------|----------|
| Setup help | [GETTING_STARTED.md](./GETTING_STARTED.md) |
| Integration issues | [INTEGRATION.md](./INTEGRATION.md) |
| API questions | [README.md](./README.md) |
| Development | [SUMMARY.md](./SUMMARY.md) |
| Azure DevOps docs | https://docs.microsoft.com/azure/devops |
| MCP Protocol | https://modelcontextprotocol.io |

---

## 📊 Project Stats

- **Language**: TypeScript
- **Runtime**: Node.js 18+
- **Protocol**: MCP (Model Context Protocol)
- **API Version**: Azure DevOps v7.0, v7.1-preview.1
- **Tools**: 11 MCP tools
- **Resources**: Projects, Repos, Pipelines, Work Items, Teams

---

## 🎓 Learning Path

### Beginner
1. Read [QUICKSTART.md](./QUICKSTART.md)
2. Set up .env and run `npm start`
3. Try listing your projects with Claude

### Intermediate
1. Read [GETTING_STARTED.md](./GETTING_STARTED.md)
2. Set up Claude Desktop integration
3. Create and update work items through Claude

### Advanced
1. Read [README.md](./README.md) for full API
2. Review [SUMMARY.md](./SUMMARY.md) for development
3. Extend with custom tools

---

## 🎯 Next Steps

**Choose your path:**

```
✅ Want to start ASAP?
   → Go to QUICKSTART.md

✅ Need detailed instructions?
   → Go to GETTING_STARTED.md

✅ Integrating with Claude?
   → Go to INTEGRATION.md

✅ Need complete reference?
   → Go to README.md

✅ Want project overview?
   → Go to SUMMARY.md
```

---

## ✅ Success Checklist

After setup, you should be able to:
- [ ] Run `npm install` successfully
- [ ] Run `npm run build` without errors
- [ ] Run `npm start` and see "ADO MCP server started successfully"
- [ ] Configure Claude Desktop with the server
- [ ] Ask Claude to "List my Azure DevOps projects"
- [ ] See your projects in Claude's response

---

**Happy automating with Azure DevOps! 🚀**

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: 2024

For the most up-to-date information, check the main README.md file.
