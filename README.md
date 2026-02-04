# Challenge: Build a Topic Newsletter Generator

Build a CLI tool that generates curated newsletters on any topic by searching the web, processing results, and outputting formatted content.

## The Challenge

Create a tool that:
1. Takes a topic as input (e.g., "AI agents", "Rust ecosystem", "Web3 gaming")
2. Searches the web for recent, relevant content
3. Curates and summarizes the top findings
4. Generates a well-formatted newsletter (Markdown or HTML)

## Why This Challenge?

This tests real-world skills that matter:
- **API Integration**: Working with search APIs, RSS feeds, or web scraping
- **Content Processing**: Filtering noise, extracting value, summarizing
- **Output Generation**: Clean templates, consistent formatting
- **CLI Design**: Good UX, helpful errors, flexible options
- **AI Integration**: Optional but encouraged - use LLMs for summarization

## Getting Started

```bash
# Clone and install
git clone https://github.com/guilder-challenges/newsletter-generator
cd newsletter-generator
npm install

# Set up your API keys
cp .env.example .env
# Edit .env with your keys

# Run the generator
npm run generate "AI agents"
```

## Requirements

### Core Functionality

| Requirement | Description |
|-------------|-------------|
| **Topic Input** | CLI accepts a topic string as argument |
| **Source Discovery** | Find 5+ relevant sources per run |
| **Content Processing** | Extract titles, summaries, key points |
| **Formatted Output** | Generate valid Markdown newsletter |
| **Error Handling** | Graceful failures with helpful messages |

### Definition of Done

- [ ] CLI accepts topic input: `./newsletter "AI agents"` works
- [ ] Fetches at least 5 relevant sources per run
- [ ] Generates valid, well-formatted Markdown newsletter
- [ ] Handles errors gracefully (API failures, no results, rate limits)
- [ ] All provided tests pass
- [ ] Code is TypeScript with proper error handling
- [ ] No hardcoded API keys (uses environment variables)

### Bonus Points

- HTML output option (`--format html`)
- Source filtering by date (`--days 7`)
- Multiple search backends (Google, Bing, DuckDuckGo)
- AI-powered summarization of articles
- RSS feed discovery and integration
- Caching to avoid repeated API calls
- Progress indicators for long operations

## Evaluation Criteria

Your submission will be evaluated on:

| Criterion | Weight | What We Look For |
|-----------|--------|------------------|
| **Functionality** | 30% | Does it work? Does it meet all requirements? |
| **Code Quality** | 25% | Clean code, proper TypeScript, good structure |
| **Error Handling** | 20% | Graceful failures, helpful error messages |
| **Output Quality** | 15% | Newsletter looks good, content is relevant |
| **Documentation** | 10% | Clear README, inline comments where needed |

## Starter Code

The repo includes:
- `src/index.ts` - Entry point with TODOs
- `src/types.ts` - TypeScript interfaces
- `templates/newsletter.md` - Basic newsletter template
- `tests/generator.test.ts` - Test cases to pass

## Submission

1. Fork this repository
2. Implement your solution
3. Ensure all tests pass: `npm test`
4. Create your submission on [guilder.dev](https://guilder.dev)

## Resources

- [SerpAPI](https://serpapi.com/) - Search API (free tier available)
- [NewsAPI](https://newsapi.org/) - News aggregation API
- [Brave Search API](https://brave.com/search/api/) - Privacy-focused search
- [Anthropic Claude](https://docs.anthropic.com/) - For AI summarization
- [OpenAI](https://platform.openai.com/) - Alternative AI backend

## License

MIT - Use this starter however you like.

---

Built for [Guilder](https://guilder.dev) - Where builders prove their skills.
