/**
 * Type definitions for the Newsletter Generator
 */

export interface Source {
  title: string
  url: string
  snippet: string
  publishedAt?: Date
  source?: string
}

export interface ProcessedArticle {
  title: string
  url: string
  summary: string
  keyPoints: string[]
  source: string
  publishedAt?: Date
}

export interface Newsletter {
  topic: string
  generatedAt: Date
  articles: ProcessedArticle[]
  totalSources: number
}

export interface GeneratorOptions {
  topic: string
  maxSources?: number
  format?: "markdown" | "html"
  outputPath?: string
  daysBack?: number
}

export interface SearchResult {
  sources: Source[]
  query: string
  totalResults: number
}

export interface GeneratorConfig {
  searchApiKey?: string
  aiApiKey?: string
  maxSources: number
  daysBack: number
}
