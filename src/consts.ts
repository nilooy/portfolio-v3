import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Niloy",
  DESCRIPTION: "Senior Software Engineer at Telnyx working on developer tools, voice AI and web applications.",
  AUTHOR: "Md Rezwan Ferdous Niloy",
}

// Work Page
export const WORK: Page = {
  TITLE: "Work experience",
  DESCRIPTION: "Engineering and founder roles in developer tools, AI, communications and web applications.",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Explore Niloy’s AI products, developer tools, browser extensions and 3D experiments.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search AI work, experience and projects by keyword.",
}

// Links
export const LINKS: Links = [
  { 
    TEXT: "Home", 
    HREF: "/", 
  },
  { 
    TEXT: "Experience", 
    HREF: "/work",
  },
  {
    TEXT: "AI work",
    HREF: "/#ai",
  },
  {
    TEXT: "CV",
    HREF: "/cv",
  },
  { 
    TEXT: "Projects", 
    HREF: "/projects", 
  },
]

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "nilooy.dev@gmail.com",
    HREF: "mailto:nilooy.dev@gmail.com",
  },
  { 
    NAME: "GitHub",
    ICON: "github",
    TEXT: "nilooy",
    HREF: "https://github.com/nilooy"
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "rezwanferdousniloy",
    HREF: "https://www.linkedin.com/in/rezwanferdousniloy",
  },
  { 
    NAME: "Twitter",
    ICON: "twitter-x",
    TEXT: "nil_ooy",
    HREF: "https://twitter.com/nil_ooy",
  },
]

