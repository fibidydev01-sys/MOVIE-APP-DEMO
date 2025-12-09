#!/bin/bash

# Script untuk collect semua file project ke dalam satu file text
# Usage: bash collect-files.sh

OUTPUT_FILE="project-files-collection.txt"
SOURCE_DIR="src"

# Warna untuk output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=====================================${NC}"
echo -e "${BLUE}  PROJECT FILES COLLECTOR${NC}"
echo -e "${BLUE}=====================================${NC}"
echo ""

# Hapus file output lama jika ada
if [ -f "$OUTPUT_FILE" ]; then
    rm "$OUTPUT_FILE"
    echo "Menghapus file output lama..."
fi

# Header
echo "=====================================" >> "$OUTPUT_FILE"
echo "PROJECT FILES COLLECTION" >> "$OUTPUT_FILE"
echo "Generated: $(date)" >> "$OUTPUT_FILE"
echo "=====================================" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Counter
total_files=0

# Function untuk process file
process_file() {
    local file=$1
    local relative_path=${file#$SOURCE_DIR/}
    
    echo "" >> "$OUTPUT_FILE"
    echo "=====================================" >> "$OUTPUT_FILE"
    echo "FILE: $relative_path" >> "$OUTPUT_FILE"
    echo "=====================================" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    cat "$file" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    
    total_files=$((total_files + 1))
    echo -e "${GREEN}✓${NC} $relative_path"
}

echo "Collecting files..."
echo ""

# APP Directory
echo -e "${BLUE}[APP]${NC}"
find "$SOURCE_DIR/app" -type f \( -name "*.tsx" -o -name "*.ts" -o -name "*.css" \) | sort | while read file; do
    process_file "$file"
done

# COMPONENTS Directory
echo ""
echo -e "${BLUE}[COMPONENTS]${NC}"
find "$SOURCE_DIR/components" -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | while read file; do
    process_file "$file"
done

# HOOKS Directory
echo ""
echo -e "${BLUE}[HOOKS]${NC}"
find "$SOURCE_DIR/hooks" -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | while read file; do
    process_file "$file"
done

# LIB Directory
echo ""
echo -e "${BLUE}[LIB]${NC}"
find "$SOURCE_DIR/lib" -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | while read file; do
    process_file "$file"
done

# STORES Directory
echo ""
echo -e "${BLUE}[STORES]${NC}"
find "$SOURCE_DIR/stores" -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | while read file; do
    process_file "$file"
done

# TYPES Directory
echo ""
echo -e "${BLUE}[TYPES]${NC}"
find "$SOURCE_DIR/types" -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | while read file; do
    process_file "$file"
done

# Footer
echo "" >> "$OUTPUT_FILE"
echo "=====================================" >> "$OUTPUT_FILE"
echo "COLLECTION COMPLETE" >> "$OUTPUT_FILE"
echo "Total Files: $total_files" >> "$OUTPUT_FILE"
echo "=====================================" >> "$OUTPUT_FILE"

echo ""
echo -e "${BLUE}=====================================${NC}"
echo -e "${GREEN}✓ Collection Complete!${NC}"
echo -e "Total files: ${GREEN}$total_files${NC}"
echo -e "Output file: ${GREEN}$OUTPUT_FILE${NC}"
echo -e "${BLUE}=====================================${NC}"