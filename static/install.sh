#!/bin/sh
# Installs Ekko: downloads the right build, checks it, and puts `ekkod` and
# `ekko` in ~/.local/bin. No sudo needed.
#
#   curl -fsSL https://ekko-website.chxta.workers.dev/install.sh | sh
#
# Set EKKO_BIN to install somewhere else.
set -eu

fail() {
	echo "ekko: $1" >&2
	exit 1
}

# Everything runs from here, so a download cut off halfway does nothing.
main() {
	base="${EKKO_BASE_URL:-https://ekko-website.chxta.workers.dev/downloads}"
	bin="${EKKO_BIN:-$HOME/.local/bin}"

	case "$(uname -s) $(uname -m)" in
	"Darwin arm64") target=aarch64-apple-darwin ;;
	"Darwin x86_64")
		target=x86_64-apple-darwin
		# A terminal running under Rosetta calls Apple silicon x86_64.
		if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || true)" = 1 ]; then
			target=aarch64-apple-darwin
		fi
		;;
	"Linux x86_64") target=x86_64-unknown-linux-gnu ;;
	*) fail "there is no build for $(uname -s) on $(uname -m) yet" ;;
	esac

	name="ekko-$target"
	tmp=$(mktemp -d)
	trap 'rm -rf "$tmp"' EXIT

	echo "Downloading Ekko for $target"
	curl -fsSL "$base/$name.tar.gz" -o "$tmp/$name.tar.gz" || fail "the download failed"
	curl -fsSL "$base/$name.tar.gz.sha256" -o "$tmp/$name.tar.gz.sha256" || fail "the download failed"

	if command -v sha256sum >/dev/null 2>&1; then
		sum=sha256sum
	else
		sum="shasum -a 256"
	fi
	(cd "$tmp" && $sum -c "$name.tar.gz.sha256" >/dev/null 2>&1) ||
		fail "the download doesn't match its checksum, so nothing was installed"

	tar -xzf "$tmp/$name.tar.gz" -C "$tmp"
	mkdir -p "$bin"
	# Move into place instead of overwriting: a running ekkod keeps working.
	for program in ekkod ekko; do
		cp "$tmp/$name/$program" "$bin/.$program.new"
		chmod 755 "$bin/.$program.new"
		mv -f "$bin/.$program.new" "$bin/$program"
	done

	echo "Installed $("$bin/ekko" --version) in $bin"
	case ":$PATH:" in
	*":$bin:"*) ;;
	*)
		echo
		echo "$bin isn't on your PATH yet. Add this line to your shell's startup file"
		echo "(~/.zshrc or ~/.bashrc), then open a new terminal:"
		echo
		echo "  export PATH=\"$bin:\$PATH\""
		;;
	esac
	echo
	echo "Start it with:  ekkod &"
	echo "Then copy some text and run:  ekko history"
}

main
