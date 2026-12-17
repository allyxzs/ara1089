.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1089 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1089 demo
grafico:
	./bin/ara1089 grafico assets/grafico.svg
serve:
	./bin/ara1089 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1089 grafico /tmp/ara1089-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1089-grafico-check.svg
	./bin/ara1089 demo > /dev/null
	./bin/ara1089 simulate exemplo/cenario.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
