.PHONY: serve watch clean

PORT := 8080

# Serve with live reload using browser-sync (npm install -g browser-sync)
serve:
	@command -v browser-sync >/dev/null 2>&1 || { echo "Install browser-sync: npm install -g browser-sync"; exit 1; }
	browser-sync start --server --files "*.css,*.html" --port $(PORT) --no-notify

# Simple Python server (no live reload)
serve-simple:
	python3 -m http.server $(PORT)

# Watch and copy to para-notes
watch:
	@echo "Watching for changes..."
	@while true; do \
		fswatch -1 divanv.css && \
		cp divanv.css ../../../muninn/para-notes/assets/ && \
		echo "Copied to para-notes"; \
	done

clean:
	rm -f *.min.css
