.PHONY: start stop build test_unit

start:
	docker compose up -d

stop:
	docker compose down

build:
	docker compose build

# Commande demandée par l'utilisateur (adaptation)
test_unit:
	@echo "Lancement des tests unitaires backend..."
	docker compose run --rm backend npm test
