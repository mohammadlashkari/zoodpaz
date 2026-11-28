APP := app

.DEFAULT_GOAL := help

help: ## Show targets
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-10s %s\n", $$1, $$2}'

$(APP)/node_modules: $(APP)/package-lock.json
	cd $(APP) && npm ci
	@touch $@

install: $(APP)/node_modules ## Install exact versions from the lockfile

dev: $(APP)/node_modules ## Start the dev server
	cd $(APP) && npm run dev

build: $(APP)/node_modules ## Single-file build: app/dist/index.html
	cd $(APP) && npm run build

preview: build ## Serve the build
	cd $(APP) && npm run preview

check: $(APP)/node_modules ## Type-check
	cd $(APP) && npm run check

clean: ## Remove build output and dependencies
	rm -rf $(APP)/dist $(APP)/node_modules

.PHONY: help install dev build preview check clean
