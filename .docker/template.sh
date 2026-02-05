#!/bin/bash

# Docker Environment Builder Script
# Generates environment-specific Docker configurations

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOCKER_DIR="$SCRIPT_DIR"
TEMPLATES_DIR="$DOCKER_DIR/templates"

# Color output for better visibility
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to copy template files
copy_template() {
    local src_template="$1"
    local dest_env="$2"
    local env_name="$2"

    if [[ ! -d "$TEMPLATES_DIR/$src_template" ]]; then
        log_error "Template directory $src_template does not exist"
        return 1
    fi

    log_info "Building $env_name environment..."

    # Remove existing environment directory
    if [[ -d "$dest_env" ]]; then
        log_warn "Removing existing $env_name environment"
        rm -rf "$DOCKER_DIR/$dest_env"
    fi

    # Create destination directory
    mkdir -p "$DOCKER_DIR/$dest_env"

    # Copy all files from template
    cp -r "$TEMPLATES_DIR/$src_template"/* "$DOCKER_DIR/$dest_env/"

    # Set appropriate permissions
    find "$DOCKER_DIR/$dest_env" -type f -name "Dockerfile" -exec chmod 644 {} \;
    find "$DOCKER_DIR/$dest_env" -type f -name "*.txt" -exec chmod 644 {} \;

    log_info "$env_name environment created successfully"
}

show_help() {
    echo "Docker Environment Builder"
    echo ""
    echo "Usage: $0 [OPTIONS] OR $0 env template"
    echo ""
    echo "Options:"
    echo "  --help, -h     Show this help message"
    echo "  --clean        Clean all generated environments"
    echo ""
    echo "  env            The environment that needs to be built (e.g. staging)"
    echo "  template       The template to be used (e.g. prod)"
    echo ""
    echo "This script generates Docker environments from templates:"
    echo "- local: Uses templates/local/"
    echo "- staging, deploy, prod: Use templates/prod/"
    exit 0
}

# Handle command line arguments
case "${1:-}" in
    --help|-h|"")
        show_help
        ;;
    --clean)
        log_info "Cleaning generated environments..."
        rm -rf "$DOCKER_DIR"/local "$DOCKER_DIR"/staging "$DOCKER_DIR"/deploy "$DOCKER_DIR"/prod
        log_info "Clean completed"
        exit 0
        ;;
    "local"|"deploy"|"staging"|"prod")
        ;;
    *)
        log_error "Unknown option: $1"
        echo "Use --help for usage information"
        exit 1
        ;;
esac

case "${2:-}" in
    "")
        show_help
        ;;

    "local"|"prod")
        copy_template $2 $1
        ;;
esac
