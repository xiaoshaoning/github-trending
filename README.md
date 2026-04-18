# GitHub Trending

A CLI tool and Claude Code skill to fetch GitHub daily trending repositories. Get the top 10 trending repositories on GitHub for any programming language.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D14.0-green.svg)](https://nodejs.org/)

## Features

- 📊 **Daily Trending**: Fetches GitHub's daily trending repositories
- 🔍 **Language Filter**: Filter by programming language (Python, JavaScript, TypeScript, etc.)
- 📈 **Top 10**: Always shows the top 10 trending repositories
- 🛠️ **Multiple Interfaces**: Use as CLI tool, Claude Code skill, or Node.js module
- 📋 **Rich Information**: Includes stars, forks, today's stars, description, and language
- ⚡ **Fast & Lightweight**: Minimal dependencies, fast execution

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm (usually comes with Node.js)

### Method 1: Clone and Install

```bash
# Clone the repository
git clone https://github.com/yourusername/github-trending.git
cd github-trending

# Install dependencies
npm install
```

### Method 2: Global CLI Tool (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/github-trending.git
cd github-trending

# Run the install script
./install.sh

# Add ~/.local/bin to your PATH if not already there
echo 'export PATH="$PATH:$HOME/.local/bin"' >> ~/.bashrc
source ~/.bashrc
```

### Method 3: npm Global Install (Future)

```bash
# Once published to npm
npm install -g github-trending
```

## Usage

### Basic Usage

```bash
# Navigate to project directory
cd github-trending

# Fetch all trending repositories
npm start
# or
npx ts-node src/index.ts
```

### With Language Filter

```bash
# Fetch trending Python repositories
npm start python
# or
npx ts-node src/index.ts python

# Fetch trending JavaScript repositories
npx ts-node src/index.ts javascript

# Fetch trending TypeScript repositories
npx ts-node src/index.ts typescript
```

### As a Global CLI Tool

After installation via `install.sh`:

```bash
# Fetch all trending repositories
github-trending

# Fetch trending for a specific language
github-trending python
github-trending rust
github-trending go
```

### Available Scripts

- `npm start` or `npm run dev` - Run the TypeScript script directly
- `npm run build` - Compile TypeScript to JavaScript
- `npm run run` - Run the compiled JavaScript
- `npm run clean` - Remove the dist directory

## As a Claude Code Skill

This project includes a Claude Code skill that allows you to fetch GitHub trending repositories directly from Claude Code.

### Using the Skill

In Claude Code, simply type:

```
/github-trending [language]
```

Examples:
- `/github-trending` - Fetch all trending repositories
- `/github-trending python` - Fetch trending Python repositories
- `/github-trending javascript` - Fetch trending JavaScript repositories

### Skill Features

- **Project-level skill**: Available in the current project
- **User-level skill**: Can be installed globally for all projects
- **Language filtering**: Optional language parameter
- **Clean output**: Formatted results in Claude Code interface

## Output Format

The tool displays repositories in two formats:

### 1. Table View (Compact)
```
Rank  Repository                    Language        Stars   Today
----------------------------------------------------------------
#1    thunderbird/thunderbolt       TypeScript      1,168   458
#2    BasedHardware/omi             Dart            10,083  824
#3    openai/openai-agents-python   Python          22,021  625
```

### 2. Detailed View
```
#1 thunderbird/thunderbolt
  URL: https://github.com/thunderbird/thunderbolt
  Description: AI You Control: Choose your models. Own your data. Eliminate vendor lock-in.
  Language: TypeScript
  Stars: 1,168 | Forks: 58
  Today's stars: 458
```

## Supported Languages

You can filter by any programming language that GitHub supports. Common examples:

- `python`
- `javascript`
- `typescript`
- `java`
- `c++`
- `c`
- `c#`
- `go`
- `rust`
- `php`
- `ruby`
- `swift`
- `kotlin`
- `dart`
- `r`
- `shell`
- `html`
- `css`

## Project Structure

```
github-trending/
├── src/
│   └── index.ts          # Main TypeScript implementation
├── dist/                 # Compiled JavaScript (after build)
├── .claude/
│   └── skills/
│       └── github-trending/
│           └── SKILL.md  # Claude Code skill definition
├── github-trending.sh    # Bash wrapper script
├── install.sh           # Installation script
├── package.json         # npm configuration
├── tsconfig.json        # TypeScript configuration
├── LICENSE              # MIT License
└── README.md           # This file
```

## Development

### Setting Up Development Environment

```bash
# Clone and install
git clone https://github.com/yourusername/github-trending.git
cd github-trending
npm install
```

### Building the Project

```bash
# Compile TypeScript to JavaScript
npm run build

# The compiled files will be in the dist/ directory
```

### Testing

Currently, there are no automated tests. Manual testing can be done by running:

```bash
npm start
npm start python
npm start javascript
```

### Code Style

- TypeScript with strict type checking
- ESLint configuration (to be added)
- Prettier formatting (to be added)

## Troubleshooting

### SSL Certificate Issues

If you encounter SSL certificate errors (common in corporate networks), the script bypasses SSL verification for testing purposes. For production use, you should configure proper SSL certificates.

### No Repositories Found

If no repositories are found, this could be due to:

1. **GitHub page structure changes**: GitHub may have updated their HTML structure
2. **Network issues**: Check your internet connection
3. **Rate limiting**: GitHub may be rate-limiting your requests

### Installation Issues

If the install script doesn't work:

1. **Check PATH**: Ensure `~/.local/bin` is in your PATH
2. **Manual installation**: You can always run the tool directly from the project directory

## Contributing

Contributions are welcome! Here's how you can help:

1. **Report bugs**: Open an issue describing the problem
2. **Suggest features**: Share your ideas for improvements
3. **Submit pull requests**: Fix bugs or add features

### Development Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to GitHub for providing the trending data
- Built with [axios](https://github.com/axios/axios) and [cheerio](https://github.com/cheeriojs/cheerio)
- Inspired by the need for quick access to trending GitHub repositories

## Changelog

### v1.0.0 (Initial Release)
- Basic GitHub trending fetching
- Language filtering support
- CLI and Claude Code skill interfaces
- Table and detailed output formats

---

**Note**: This tool is for educational and personal use. Please respect GitHub's terms of service and rate limits.