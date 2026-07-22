const API_URL = 'https://api.frankfurter.dev/v2/rates';

export async function fetchExchange(base: string): Promise<Record<string, number> | null> {
    const quotes = 'BAM,RSD,EUR,GBP,CHF,USD,CAD,AUD,SAR';

    try {
        const response = await fetch(`${API_URL}?base=${base}&quotes=${quotes}`);

        if (!response.ok) throw new Error(`Network Error - ${response.status}`);

        const data = await response.json();

        const ratesMap: Record<string, number> = {};
        data.forEach((item: any) => {
            ratesMap[item.quote] = item.rate;
        });

        return ratesMap;
    } catch (error) {
        console.error('Failed to fetch exchange: ', error);
        return null;
    }
}
