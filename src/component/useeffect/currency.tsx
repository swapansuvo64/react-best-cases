import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Base_url = "https://apip.cc"
export default function Currency() {
    const [country, setCountry] = useState<any[]>([])
    const [Currency, setCurrency] = useState<any[]>([])
    const [selectedCurrency, setSelectedCurrency] = useState('usd');
    const [amount, setAmount] = useState<any>(1)
    const [converted, setConverted] = useState<any>(0)
    const currencies = `
usd eur gbp btc aed afn all amd ang aoa ars aud awg azn bam bbd bdt bgn bhd bif 
bmd bnd bob brl bsd btn bwp byn bzd cad cdf chf clf clp cnh cny cop crc cuc cup 
cve czk djf dkk dop dzd egp ern etb fjd fkp gel ggp ghs gip gmd gnf gtq gyd hkd 
hnl hrk htg huf idr ils imp inr iqd irr isk jep jmd jod jpy kes kgs khr kmf kpw 
krw kwd kyd kzt lak lbp lkr lrd lsl lyd mad mdl mga mkd mmk mnt mop mru mur mvr 
mwk mxn myr mzn nad ngn nio nok npr nzd omr pab pen pgk php pkr pln pyg qar ron 
rsd rub rwf sar sbd scr sdg sek sgd shp sll sos srd ssp std stn svc syp szl thb 
tjs tmt tnd top try ttd twd tzs uah ugx uyu uzs ves vnd vuv wst xaf xag xau xcd 
xdr xof xpd xpf xpt yer zar zmw zwl
  `
        .trim()
        .split(/\s+/);
    useEffect(() => {
        const fetchCountry = async () => {
            try {
                const response = await axios.get(`${Base_url}/json`);
                setCountry(response.data);
                console.log("Country Data:", response.data);
                const Currency = response.data.Currency;
                setCurrency(Currency.toLowerCase());
            } catch (error) {
                console.log("Error fetching country data:", error);
            }

        }
        fetchCountry();

    }, [])

    //converter
    useEffect(() => {

        const covertCurrency = async () => {
            try {
                const response = await axios.get(`${Base_url}/api-rates/${amount}-${Currency}2${selectedCurrency}`)
                setConverted(response.data)
                console.log(response.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        covertCurrency();
    }, [amount, Currency, selectedCurrency])


    return (
        <div>
            <div>Currency Coverter</div>
            <div>ip: {country.ip}</div>
            <div>
                Current location data:
                <p>{country.Postal},{country.City},{country.RegionName},{country.CountryName},
                </p>
                <p>Currency: {Currency}</p>
            </div>
            <div>
                select currency to convert from {Currency} :
                <select value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}>
                    {
                        currencies.map((currency, index) => (
                            <option key={index} value={currency}>{currency}</option>
                        ))
                    }

                </select>
            </div>

            <input
                type='number'
                className='border-2 border-black'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <div>
                result: {converted}
            </div>

        </div>
    )
}