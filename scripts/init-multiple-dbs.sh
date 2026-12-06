#!/bin/bash
set -e

# Create multiple databases
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE DATABASE wealth_e_ia;
    GRANT ALL PRIVILEGES ON DATABASE wealth_e_ia TO "$POSTGRES_USER";
EOSQL