PYTHON_FILES := $(shell find scripts -type f -name '*.py' -print)
JSON_FILES := $(shell find scripts/queue -type f -name '*.json' -print)

.PHONY: check python-check json-check frontend-build

check: python-check json-check

python-check:
	python3 -m py_compile $(PYTHON_FILES)

json-check:
	@for file in $(JSON_FILES); do \
		python3 -m json.tool "$$file" >/dev/null || exit 1; \
	done

frontend-build:
	cd frontend && npm run build
