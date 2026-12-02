#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("magento", "magento-scraper-mcp");
