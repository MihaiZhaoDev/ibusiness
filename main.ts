const Categories = {
    Property: 'property',
    Retail: 'retail',
}

export type Loan = {
    id: number;
    category: string;
    risk_band: string;
    amount: number;
}

export const loans: Loan[] = [
    {
        "id": 1,
        "category": Categories.Property,
        "risk_band": "A",
        "amount": 1000
    },
    {
        "id": 2,
        "category": Categories.Retail,
        "risk_band": "B",
        "amount": 2000
    },
    {
        "id": 3,
        "category": Categories.Property,
        "risk_band": "A+",
        "amount": 3000
    },
    {
        "id": 4,
        "category": Categories.Property,
        "risk_band": "C",
        "amount": 2000
    },
    {
        "id": 5,
        "category": Categories.Retail,
        "risk_band": "D",
        "amount": 4000
    },
    {
        "id": 6,
        "category": Categories.Property,
        "risk_band": "E",
        "amount": 2000
    },
    {
        "id": 7,
        "category": Categories.Retail,
        "risk_band": "A",
        "amount": 1000
    }
]
export class Investor {
    name: string;
    amount: number;
    interestedCategories: string[];
    interestedRiskBands: string[];
    interestedPercentage: {
        category: string;
        percentage: number;
    }

    constructor(name, amount, interestedCategories?, interestedRiskBands?, interestedPercentage?) {
        this.name = name;
        this.amount = amount;
        this.interestedCategories = interestedCategories;
        this.interestedRiskBands = interestedRiskBands;
        this.interestedPercentage = interestedPercentage
    }

    subtractAmountInvested(amount: number) {
        this.amount -= amount;
    }
}

export const investors = [
    new Investor("Bob", 2000, ["property"]),
    new Investor("Anna", 5000, ["property", "retail"]),
    new Investor("Jeff", 6000, null, ["A"]),
    new Investor("Dave", 10000, null , null, { category: "property", percentage: 30 }),
    new Investor("Albert", 12000, null, ["A+", "B", "C", "D", "E"])
]

const filterInvestorsOnLoan = (category?: string, riskBand?: string): Investor[] => {
    return investors.filter(investor => {
        let conditionsMet = true;
        if (category) {
            if (investor.interestedCategories) {
                console.log(investor)
                conditionsMet = conditionsMet && investor.interestedCategories?.some((c: any) => c === category)
            }
        }
        if (riskBand) {
            if (investor.interestedRiskBands) {
                conditionsMet = conditionsMet && investor.interestedRiskBands?.some(c => c === riskBand)
            }
        }
        return conditionsMet;
    });
}

const filterAvailableFundsInvestors = (filteredInvestors: any[], amount: number) => {
    return filteredInvestors.filter(investor => investor.amount >= amount);
}

export const assignLoans = (loans: Loan[], investors: Investor[]) => {
    const doneLoans: any = [];
    // Iterate the loans
    for (let loan of loans) {
        // Return the investors that matches the critia
        const validInvestors = filterInvestorsOnLoan(loan.category, loan.risk_band);

        // Return the invertors which the amount available
        const availableFundsInvestors = filterAvailableFundsInvestors(validInvestors, loan.amount);

        if (availableFundsInvestors.length > 0) {
            doneLoans.push({
                ...loan,
                investor: availableFundsInvestors[0]
            });

            // Subtract the amount of the investor
            availableFundsInvestors[0].subtractAmountInvested(loan.amount);
        }

    }

    return doneLoans;
}

console.log(assignLoans(loans, investors));
