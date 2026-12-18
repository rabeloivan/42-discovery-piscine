#!/bin/bash
if [ "$#" -eq 0 ]; then
	printf "%s\n" "No arguments supplied"
fi

for arg in "$@"; do
	mkdir "ex$arg"
done
