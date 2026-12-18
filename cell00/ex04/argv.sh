#!/bin/bash
if [ "$#" -eq 0 ]; then
	printf "%s\n" "No arguments supplied"
fi

for arg in "${@:1:3}"; do
	printf "%s\n" "$arg"
done
