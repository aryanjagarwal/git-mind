# GitMind Setup Guide

## 📦 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

GitMind supports three AI providers. You only need to configure **one** of them.

#### Option A: OpenAI (Recommended)

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Add your key to `.env`:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

#### Option B: Anthropic Claude

1. Get your API key from [Anthropic Console](https://console.anthropic.com/)
2. Add to `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```

#### Option C: Google Gemini

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to `.env`:
   ```
   GOOGLE_API_KEY=your-key-here
   ```

### 3. Build the Project

```bash
npm run build
```

### 4. Install Globally (Optional)

To use `gitmind` command anywhere:

```bash
npm link
```

Or install globally:

```bash
npm install -g .
```

---

## 🚀 Usage

### Interactive Mode (Default)

Stage your changes and run:

```bash
gitmind
```

You'll see:
1. Generated commit message
2. Options to: Commit, Edit, or Cancel

### Auto Mode

Automatically commit without confirmation:

```bash
gitmind --auto
```

### Development Mode

Run without building:

```bash
npm run dev
```

---

## 📝 Example Workflow

```bash
# Make some changes
echo "console.log('hello');" >> src/index.ts

# Stage changes
git add src/index.ts

# Generate and commit
gitmind

# Output:
# ✓ Using OpenAI for commit message generation
# ℹ Staged files: src/index.ts
# ℹ Generating commit message with OpenAI...
#
# 📝 Generated commit message:
# ──────────────────────────────────────────────────
# feat(core): add hello world logging
# ──────────────────────────────────────────────────
#
# ? What would you like to do?
#   ✓ Commit with this message
#   ✎ Edit message
#   ✗ Cancel
```

---

## 🔧 Troubleshooting

### "Not a git repository"

Make sure you're in a git repository:
```bash
git init
```

### "No staged changes found"

Stage your files first:
```bash
git add <files>
# or
git add .
```

### "No API key found"

1. Check that `.env` file exists
2. Verify your API key is correct
3. Make sure there are no extra spaces or quotes

### API Errors

- **OpenAI**: Check your billing and rate limits
- **Anthropic**: Verify your API key has access to Claude
- **Gemini**: Ensure API is enabled in Google Cloud Console

---

## 🎯 Tips

1. **Stage selectively**: Use `git add -p` to stage specific changes
2. **Review diffs**: Run `git diff --cached` to see what will be committed
3. **Edit messages**: Use the Edit option to customize AI-generated messages
4. **Auto mode**: Great for quick commits in personal projects

---

## 🔐 Security

- Never commit your `.env` file
- Keep your API keys private
- Use environment variables in CI/CD
- Rotate keys if accidentally exposed

---

## 📚 Next Steps

- Read the [README](readme.md) for the full roadmap
- Check out Phase 2 features (coming soon)
- Contribute to the project

---

**Need help?** Open an issue on GitHub or check the documentation.
