import os
from pathlib import Path


TEXT = (
    # Setup: the neglected plant takes legal action.
    "Day 7 unwatered: I've filed for emancipation — "
    # Escalation: fellow plants form the legal team.
    "the spider plant is my lawyer, the cactus my witness, "
    # Punchline: address the owner directly.
    "and you? You're officially the drought."
)


def main() -> None:
    assert 1 <= len(TEXT) <= 160
    assert TEXT.strip(), "Entry must not be blank"
    assert TEXT.splitlines() == [TEXT], "Entry must contain no line breaks"

    output_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "entry.txt").write_bytes(TEXT.encode("utf-8"))


if __name__ == "__main__":
    main()
