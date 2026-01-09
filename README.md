Fed Test AI Automation Pipeline
===============================

Overview
--------
This project provides an end-to-end automation pipeline for federal test environments. It leverages Playwright for browser automation, TypeScript for scripting, and integrates AI agents to assist in test generation, execution, and reporting.

Features
--------
- Automated UI and functional testing
- AI-assisted test creation and suggestions
- CI/CD friendly setup
- Multi-browser support
- Modular, maintainable test framework

Getting Started
---------------
1. Clone the repository:
   git clone https://github.com/MarwanSultan/fed_test_ai_automation_pipeline.git
   cd fed_test_ai_automation_pipeline

2. Install dependencies:
   npm install

3. Run tests locally:
   npx playwright test

AI Agent Setup (VSCode)
-----------------------
1. Install VSCode AI extension:
   code --install-extension ms-vscode.vscode-ai

2. Initialize AI agents for the project:
   npx ai-agent init --loop=VSCode

3. Start the AI-assisted workflow:
   npx ai-agent start

Folder Structure
----------------
- specs/       : Test specifications and scenarios
- tests/       : Automated test scripts
- .vscode/     : VSCode project settings and AI agent config
- playwright.config.ts : Playwright configuration
- va_gov_test_plan.md  : Example test plan

Contributing
------------
1. Fork the repo
2. Create a branch: git checkout -b feature/your-feature
3. Commit changes: git commit -m "Add your feature"
4. Push: git push origin feature/your-feature
5. Open a Pull Request

License
-------
MIT License
