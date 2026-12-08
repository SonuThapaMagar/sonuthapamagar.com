import json
import re
from pathlib import Path

#Project path
PROJECT_ROOT=Path(__file__).resolve().parent.parent

SOURCE_FILE=PROJECT_ROOT/"knowledge_base"/"portfolio_knowledge_base.md"
OUTPUT_FILE = PROJECT_ROOT / "knowledge_base" / "chunks.json"

MAX_CHUNK_SIZE = 1000


def split_into_sections(markdown_text):
    """Split Markdown content using level-two headings."""

    sections = []
    current_section = None
    current_content = []

    for line in markdown_text.splitlines():

        if line.startswith("## "):

            # Save the previous section
            if current_section is not None:
                content = "\n".join(current_content).strip()

                if content:
                    sections.append({
                        "section": current_section,
                        "content": content
                    })

            # Start a new section
            current_section = line.replace("## ", "", 1).strip()
            current_content = []

        elif current_section is not None:
            current_content.append(line)

        # Content before the first ## heading is ignored

    # Save the final section
    if current_section is not None:
        content = "\n".join(current_content).strip()

        if content:
            sections.append({
                "section": current_section,
                "content": content
            })

    return sections

def split_long_block(text, max_size):
    """Split an unusually long paragraph at word boundaries."""

    words = text.split()
    pieces = []
    current = ""

    for word in words:
        candidate = f"{current} {word}".strip()

        if len(candidate) > max_size and current:
            pieces.append(current)
            current = word
        else:
            current = candidate

    if current:
        pieces.append(current)

    return pieces


def create_chunks(sections):
    """Create smaller chunks while preserving section context."""

    chunks = []

    for section in sections:
        section_name = section["section"]
        heading = f"Section: {section_name}"

        # Separate content into paragraphs
        paragraphs = re.split(
            r"\n\s*\n",
            section["content"]
        )

        current_text = heading

        for paragraph in paragraphs:
            paragraph = paragraph.strip()

            if not paragraph:
                continue

            # Split paragraphs that exceed the chunk size
            blocks = (
                split_long_block(paragraph, MAX_CHUNK_SIZE - len(heading) - 2)
                if len(heading) + len(paragraph) > MAX_CHUNK_SIZE
                else [paragraph]
            )

            for block in blocks:
                candidate = current_text + "\n\n" + block

                if len(candidate) > MAX_CHUNK_SIZE and current_text != heading:
                    chunks.append({
                        "section": section_name,
                        "text": current_text
                    })

                    current_text = heading + "\n\n" + block

                else:
                    current_text = candidate

        # Save remaining content
        if current_text != heading:
            chunks.append({
                "section": section_name,
                "text": current_text
            })

    # Assign unique IDs
    for index, chunk in enumerate(chunks, start=1):
        chunk["id"] = f"portfolio-{index}"

    return chunks


def main():
    # Read the Markdown knowledge base
    markdown_text = SOURCE_FILE.read_text(encoding="utf-8")

    # Step 1: Split into sections
    sections = split_into_sections(markdown_text)

    # Step 2: Create smaller chunks
    chunks = create_chunks(sections)

    # Save chunks as JSON for inspection
    OUTPUT_FILE.write_text(
        json.dumps(chunks, indent=4, ensure_ascii=False),
        encoding="utf-8"
    )

    print(f"Sections found: {len(sections)}")
    print(f"Chunks created: {len(chunks)}")
    print(f"Saved to: {OUTPUT_FILE}")

    # Preview the first chunk
    if chunks:
        print("\nFirst chunk:")
        print(json.dumps(chunks[0], indent=4, ensure_ascii=False))


if __name__ == "__main__":
    main()
