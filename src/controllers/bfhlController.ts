import { Request, Response } from "express";

export const postBfhl = (req: Request, res: Response) => {
	try {
		const { data } = req.body;

		const userId = "mayukh_chaturvedi_23012004";
		const email = "mayukhchaturvedi@gmail.com";
		const rollNumber = "22BIT0691";

		const oddNumbers: string[] = [];
		const evenNumbers: string[] = [];
		const alphabets: string[] = [];
		const specialCharacters: string[] = [];
		let sum = 0;

		const alphaRegex = /^[a-zA-Z]+$/;

		data.forEach((item: any) => {
			const strItem = String(item);

			if (!isNaN(Number(strItem)) && !alphaRegex.test(strItem)) {
				const num = parseInt(strItem, 10);
				sum += num;
				if (num % 2 === 0) {
					evenNumbers.push(strItem);
				} else {
					oddNumbers.push(strItem);
				}
			} else if (alphaRegex.test(strItem)) {
				alphabets.push(strItem.toUpperCase());
			} else {
				specialCharacters.push(strItem);
			}
		});

		const allCharsString = data
			.filter((item: any) => alphaRegex.test(String(item)))
			.join("");

		const reversedString = allCharsString.split("").reverse().join("");

		const concatString = reversedString
			.split("")
			.map((char: string, index: number) => {
				return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
			})
			.join("");

		const response = {
			is_success: true,
			user_id: userId,
			email: email,
			roll_number: rollNumber,
			odd_numbers: oddNumbers,
			even_numbers: evenNumbers,
			alphabets: alphabets,
			special_characters: specialCharacters,
			sum: String(sum),
			concat_string: concatString,
		};

		return res.status(200).json(response);
	} catch (error) {
		console.error("Error processing request:", error);
		return res.status(500).json({
			is_success: false,
			error: "An internal server error occurred.",
		});
	}
};
