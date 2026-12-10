// Module 7: Debt capital markets and credit (days 181-210). Days 181-207 authored here; 208-210 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 181 ----------
{ const eb=250; const claims=[{name:'Senior secured loan',amount:800},{name:'Senior unsecured notes',amount:500},{name:'Subordinated notes',amount:300}]; const w2000=f.waterfall(2000,claims), w1200=f.waterfall(1200,claims), w600=f.waterfall(600,claims); const debt=1600; const eq2000=2000-debt;
add(181,'The capital stack: debt, priority and recovery',{kind:'F',skills:['dcm.stack'],
 obj:['Describe the capital stack from senior secured debt to equity.','Apply a recovery waterfall at different enterprise values.','Find the value at which each layer is wiped out.'],
 teach:[
  'A company funds itself with layers of capital that rank differently when value is shared. Senior secured debt is paid first and is backed by specific assets. Senior unsecured debt ranks next, then subordinated debt, then preferred shares, and equity last. A higher rank means lower risk, a lower interest rate and a smaller upside.',
  `Take a company with EBITDA of $${eb} million and three debt layers: a senior secured loan of $800 million, senior unsecured notes of $500 million and subordinated notes of $300 million. Total debt is $${debt} million, ${R(debt/eb,1)}× EBITDA; senior secured debt alone is ${R(800/eb,1)}×.`,
  `In a sale or restructuring, value is applied to claims in order of priority: the recovery waterfall. At an enterprise value of $2,000 million everyone is repaid and equity receives $${eq2000} million. At $1,200 million the secured loan is repaid in full, the unsecured notes receive $${R(w1200[1].paid,0)} million (${R(w1200[1].recovery*100,0)}%), and the subordinated notes and equity receive nothing.`,
  `At $600 million even the secured lenders lose: they recover $${R(w600[0].paid,0)} million, ${R(w600[0].recovery*100,0)}%. The cushion beneath each layer is the key measure of safety: subordinated holders are wiped out below $1,300 million (800 + 500), unsecured holders below $800 million, equity below $1,600 million.`,
  'This is why pricing follows rank. Secured lenders accept a lower margin because they expect to recover most of their money in default; subordinated lenders demand a high yield because they recover little. Covenants, collateral and guarantees all work by improving a lender\'s position in the stack.',
  `Worked example: claims of $100 senior and $50 junior with value of $120. Senior is repaid in full; junior receives $20, a recovery of 40%; equity receives zero.`],
 kc:[
  ['Senior secured debt is repaid:','First',['Last','After equity','Never'],'Highest priority.'],
  ['A lower rank usually means:','Higher yield and lower recovery',['Lower yield','Higher recovery','No risk'],'Risk follows rank.'],
  ['A recovery waterfall applies value:','To claims in order of priority',['Equally to all','To equity first','Randomly'],'Priority governs.'],
  ['Equity receives value only after:','All debt claims are paid',['Tax','Fees only','Dividends'],'The residual claim.'],
  ['The cushion below a layer is:','The value that must be lost before it takes a loss',['Its coupon','Its fee','Its tax'],'Measure of safety.'],
  ['Collateral improves a lender\'s:','Position in the stack',['Tax','EPS','Dividend'],'Security and priority.']],
 case:{title:'The capital stack of Calder Industrial (fictional)',scenario:'Calder has EBITDA of $250 million and debt of $800 million senior secured, $500 million senior unsecured and $300 million subordinated. Apply the waterfall at enterprise values of $2,000m, $1,200m and $600m. Round to 2 decimals ($ million unless stated).',
  items:[['Total debt ($m)',debt,'$800 + $500 + $300.'],['Senior secured debt ÷ EBITDA (x)',R(800/eb),'$800 ÷ $250.'],['Total debt ÷ EBITDA (x)',R(debt/eb),'$1,600 ÷ $250.'],['Equity value at an EV of $2,000m ($m)',eq2000,'$2,000 − $1,600.'],['Unsecured recovery at an EV of $1,200m (%)',P(w1200[1].recovery),'$400 ÷ $500.'],['Subordinated recovery at an EV of $1,200m (%)',P(w1200[2].recovery),'Nothing remains after the unsecured.'],['Secured recovery at an EV of $600m (%)',P(w600[0].recovery),'$600 ÷ $800.'],['EV below which subordinated holders lose everything ($m)',1300,'$800 + $500.']],
  w:['In 100 words or fewer: explain to a junior investor why the subordinated notes must pay a higher yield than the secured loan.',[['priority',2,'Explains ranking in the waterfall.'],['numbers',2,'Uses recovery at a lower value.'],['pricing',2,'Links risk to yield.']]]},
 x:{brief:'Build a recovery waterfall in Excel. Put the three debt claims and an enterprise value scenario in blue inputs. Calculate payment and recovery for each layer using MIN and the remaining value, the equity value, and the EV at which each layer is wiped out. Then change the scenario EV to $1,000 million and note the unsecured recovery; restore $1,200 million.',
   acc:`At an EV of $1,200 million the unsecured notes recover ${P(w1200[1].recovery,0)}% and the subordinated notes nothing.`,key:{sheet:'Model',cells:[{cell:'C8',label:'Unsecured recovery at the scenario EV (decimal)',expected:w1200[1].recovery,tolerance:{abs:0.0005}},{cell:'B12',label:'EV at which subordinated is wiped out',expected:1300}]},scenario:{enterpriseValue:1000,expectedUnsecuredRecovery:f.waterfall(1000,claims)[1].recovery}},
 exam:{title:'Waterfall arithmetic',items:[
  ['Senior $100, junior $50, value $120. Junior paid ($)?',20,'$120 − $100.'],
  ['Junior recovery (%)?',40,'$20 ÷ $50.'],
  ['Equity receives ($)?',0,'Nothing remains.'],
  ['Value needed for the junior to be repaid in full ($)?',150,'$100 + $50.']],
  w:['In 75 words or fewer: what does a recovery waterfall show?',[['order',2,'Explains value goes to claims in priority order.'],['loss',2,'Shows which layers take a loss.']]]}});
}

// ---------- Day 182 ----------
{ const b5=f.bondPrice({couponRate:.06,ytm:.05,n:5}), b6=f.bondPrice({couponRate:.06,ytm:.06,n:5}), b7=f.bondPrice({couponRate:.06,ytm:.07,n:5}); const semi=f.bondPrice({couponRate:.06,ytm:.05,n:5,freq:2}); const zero=f.bondPrice({couponRate:0,ytm:.05,n:5}); const cy=60/b5; const chg=b7/b5-1;
add(182,'Bond pricing: price and yield',{kind:'F',skills:['dcm.bond_price'],
 obj:['Price a bond as the present value of its coupons and principal.','Explain why price and yield move in opposite directions.','Price zero-coupon and semi-annual bonds.'],
 teach:[
  'A bond promises fixed coupon payments and the return of face value at maturity. Its price is the present value of those payments at the yield the market requires. If you can discount an annuity and a lump sum, you can price a bond.',
  `A five-year bond with a 6% annual coupon and a face value of $1,000 pays $60 a year and $1,000 at the end. At a market yield of 5% it is worth $${R(b5)}; at 6% it is worth exactly par, $${R(b6)}; at 7% it is worth $${R(b7)}.`,
  `Price and yield move in opposite directions: when the required yield rises from 5% to 7%, the price falls ${R(-chg*100)}%. A bond whose coupon is above the market yield trades at a premium to face; below, at a discount; equal, at par.`,
  `Most bonds pay semi-annually. Use half the coupon and half the yield with twice as many periods: the same bond priced at a 5% yield with semi-annual payments is worth $${R(semi)}, slightly more than the annual-pay price, because cash arrives sooner.`,
  `A zero-coupon bond pays no coupons; its price is simply the discounted face value: $1,000 ÷ 1.05⁵ = $${R(zero)}. It is more sensitive to yield changes than a coupon bond of the same maturity because all of its cash comes at the end.`,
  `Worked example: three-year bond, 4% annual coupon, face $100, yield 5%. Price = 4 × 2.7232 + 100 × 0.8638 = $97.28; at a 4% yield the price is par.`],
 kc:[
  ['A bond\'s price equals:','PV of coupons plus PV of face value',['Face value only','Sum of coupons','Coupon ÷ yield'],'Discounted cash flows.'],
  ['When yields rise, bond prices:','Fall',['Rise','Stay the same','Double'],'Inverse relationship.'],
  ['A bond with a coupon above the market yield trades:','At a premium',['At a discount','At par','At zero'],'Extra coupon is valuable.'],
  ['A bond priced at par has:','Coupon equal to yield',['Zero coupon','Coupon above yield','Coupon below yield'],'No premium or discount.'],
  ['A zero-coupon bond\'s price is:','The discounted face value',['Face value','Zero','Coupon × years'],'One payment.'],
  ['For semi-annual bonds use:','Half the coupon, half the yield, twice the periods',['The same inputs','Twice the yield','Half the periods'],'Match the payment frequency.']],
 case:{title:'Pricing a Calder Industrial bond (fictional)',scenario:'Calder has a five-year bond with a 6% annual coupon and a $1,000 face value. Price it at different yields. Round to 2 decimals ($).',
  items:[['Price at a 5% yield ($)',R(b5),'$60 × 4.3295 + $1,000 ÷ 1.05⁵.'],['Price at a 6% yield ($)',R(b6),'Coupon equals yield: par.'],['Price at a 7% yield ($)',R(b7),'$60 × 4.1002 + $1,000 ÷ 1.07⁵.'],['Price change when the yield rises from 5% to 7% (%)',P(chg),'$959.00 ÷ $1,043.29 − 1.'],['Price at 5% with semi-annual payments ($)',R(semi),'$30 per period, 10 periods, 2.5%.'],['Price of a five-year zero-coupon bond at 5% ($)',R(zero),'$1,000 ÷ 1.05⁵.'],['Current yield at $1,043.29 (%)',P(cy),'$60 ÷ $1,043.29.'],['Premium over face at a 5% yield ($)',R(b5-1000),'$1,043.29 − $1,000.']],
  w:['In 100 words or fewer: explain why a rise in interest rates lowers bond prices and which bonds are hit hardest.',[['mechanism',2,'Explains discounting at a higher rate.'],['numbers',2,'Uses the price change.'],['duration',2,'Notes long-maturity or low-coupon bonds fall most.']]]},
 x:{brief:'Build a bond pricing sheet in Excel. Put face value, coupon rate, years, yield and payments per year in blue inputs. Calculate the price with the PV function and also with a discounted cash flow table, the current yield and the premium or discount. Add a price-yield table from 3% to 9%. Then change the yield to 7% and note the price; restore 5%.',
   acc:`The bond is worth $${R(b5)} at 5% and $${R(b7)} at 7%.`,key:{sheet:'Model',cells:[{cell:'B9',label:'Price',expected:b5,tolerance:{abs:0.02}},{cell:'B11',label:'Current yield (decimal)',expected:cy,tolerance:{abs:0.0002}}]},scenario:{yield:.07,expectedPrice:b7}},
 exam:{title:'Bond pricing arithmetic',items:[
  ['Coupon $4, yield 4%, 3 years, face $100. Price ($)?',100,'Coupon equals yield.'],
  ['Price at 5% ($)?',R(f.bondPrice({face:100,couponRate:.04,ytm:.05,n:3})),'$4 × 2.7232 + $100 × 0.8638.'],
  ['Discount to par ($)?',R(100-f.bondPrice({face:100,couponRate:.04,ytm:.05,n:3})),'$100 − $97.28.'],
  ['Zero-coupon, 3 years, 5%, face $100. Price ($)?',R(100/1.05**3),'$100 ÷ 1.05³.']],
  w:['In 75 words or fewer: why does a bond trade below par when the market yield exceeds its coupon?',[['coupon gap',2,'Explains the coupon is below what the market requires.'],['discount',2,'Notes the price falls until the return matches the yield.']]]}});
}

// ---------- Day 183 ----------
{ const pA=950, pB=1030; const ytmA=f.bondYtm({couponRate:.05,price:pA,n:5}); const cyA=50/pA; const nomB=f.bondYtm({couponRate:.06,price:pB,n:8,freq:2}); const per=nomB/2; const effB=Math.pow(1+per,2)-1; const cyB=60/pB; const spr=ytmA-.04;
add(183,'Yield to maturity and current yield',{kind:'F',skills:['dcm.ytm'],
 obj:['Calculate yield to maturity from a bond price.','Distinguish current yield, nominal yield and effective annual yield.','Express a yield spread in basis points.'],
 teach:[
  'Yield to maturity (YTM) is the single discount rate that makes the present value of a bond\'s cash flows equal to its price. It is the return an investor earns if the bond is held to maturity and all coupons are reinvested at the same rate. There is no formula; it is found by trial or with a spreadsheet function.',
  `Take a five-year bond with a 5% annual coupon on $1,000 face, priced at $950. The coupon is $50 and the discount to face is $50. The current yield is $50 ÷ $950 = ${R(cyA*100)}%, but the YTM is ${R(ytmA*100)}%, higher because the bond also gains $50 as it moves to par.`,
  'Current yield ignores the gain or loss to maturity; it is a rough measure of income only. YTM includes both coupons and the pull to par. A discount bond has a YTM above its current yield, which is above its coupon rate; a premium bond has the reverse order.',
  `Semi-annual bonds quote a nominal yield: twice the periodic yield. An eight-year 6% semi-annual bond priced at $1,030 has a periodic yield of ${R(per*100,3)}% and a nominal YTM of ${R(nomB*100)}%. The effective annual yield is (1 + ${R(per*100,3)}%)² − 1 = ${R(effB*100)}%, a little higher than the nominal figure.`,
  `A yield spread is the difference between a bond\'s yield and a benchmark such as a government bond, quoted in basis points (one hundredth of a percentage point). If the benchmark yields 4.0%, bond A\'s spread is ${R(ytmA*100)}% − 4.0% = ${R(spr*10000,0)} basis points.`,
  `Worked example: price $980, 3 years, 6% coupon, face $1,000. Current yield 6.12%; YTM about 6.76%.`],
 kc:[
  ['YTM is:','The discount rate that equates PV of cash flows to price',['The coupon rate','Coupon ÷ price','Tax rate'],'The internal rate of return.'],
  ['Current yield ignores:','Gain or loss to maturity',['Coupons','Price','Face value'],'Income only.'],
  ['A discount bond\'s YTM is:','Above its current yield',['Below its current yield','Zero','Equal to coupon'],'Pull to par adds return.'],
  ['A nominal semi-annual yield is:','Twice the periodic yield',['Half the periodic yield','The effective yield','Zero'],'Quoting convention.'],
  ['A basis point is:','0.01 percentage point',['1 percentage point','0.1 percentage point','10 percentage points'],'One hundredth of one percent.'],
  ['A yield spread measures:','Yield above a benchmark',['Price above face','Coupon above yield','Tax'],'Compensation for credit risk.']],
 case:{title:'Yields on Calder bonds (fictional)',scenario:'Bond A: five years, 5% annual coupon, price $950. Bond B: eight years, 6% semi-annual coupon, price $1,030. The five-year government yield is 4.0%. Round to 2 decimals (percentages as shown).',
  items:[['Bond A yield to maturity (%)',P(ytmA),'Solve $950 = PV of coupons and face.'],['Bond A current yield (%)',P(cyA),'$50 ÷ $950.'],['Bond A discount to face ($)',50,'$1,000 − $950.'],['Bond A spread over the 4.0% government yield (basis points)',R(spr*10000,0),'(YTM − 4.0%) × 10,000.'],['Bond B nominal yield to maturity (%)',P(nomB),'Twice the semi-annual yield.'],['Bond B effective annual yield (%)',P(effB),'(1 + nominal ÷ 2)² − 1.'],['Bond B current yield (%)',P(cyB),'$60 ÷ $1,030.'],['Bond B premium over face ($)',30,'$1,030 − $1,000.']],
  w:['In 100 words or fewer: explain to a new investor why a bond\'s YTM differs from its coupon rate and its current yield.',[['coupon',2,'Defines coupon and current yield.'],['pull to par',2,'Explains the gain or loss to maturity.'],['numbers',2,'Uses bond A\'s figures.']]]},
 x:{brief:'Build a yield calculator in Excel. Put face, coupon rate, price, years, payments per year and the benchmark yield in blue inputs. Calculate the YTM with the RATE function, the current yield, nominal and effective yields and the spread in basis points. Then change the price to $1,000 and note the YTM; restore $950.',
   acc:`Bond A\'s YTM is ${P(ytmA)}%, a spread of ${R(spr*10000,0)} basis points.`,key:{sheet:'Model',cells:[{cell:'B10',label:'YTM (decimal)',expected:ytmA,tolerance:{abs:0.0003}},{cell:'B13',label:'Spread (basis points)',expected:spr*10000,tolerance:{abs:3}}]},scenario:{price:1000,expectedYtm:.05}},
 exam:{title:'Yield arithmetic',items:[
  ['Price $980, coupon 6%, face $1,000. Current yield (%)?',R(60/980*100),'$60 ÷ $980.'],
  ['Yield 6.84%, benchmark 4.50%. Spread (basis points)?',234,'(6.84 − 4.50) × 100.'],
  ['Semi-annual yield 3.2%. Nominal yield (%)?',6.4,'2 × 3.2%.'],
  ['Effective annual yield (%)?',R((1.032**2-1)*100),'1.032² − 1.']],
  w:['In 75 words or fewer: when is current yield a poor measure of return?',[['gain',2,'Explains it ignores the gain or loss to maturity.'],['discount',2,'Notes large discounts or premiums distort it.']]]}});
}

// ---------- Day 184 ----------
{ const o={couponRate:.05,ytm:.05,n:5}; const p0=f.bondPrice(o); const mac=f.macaulayDuration(o); const md=f.modifiedDuration(mac,.05); const cv=f.convexity(o); const p1=f.bondPrice({...o,ytm:.06}); const exact=p1/p0-1; const dOnly=-md*.01; const dc=-md*.01+.5*cv*.0001; const err=(dOnly-exact);
add(184,'Duration and convexity: measuring interest rate risk',{kind:'F',skills:['dcm.duration'],
 obj:['Calculate Macaulay and modified duration.','Estimate a price change from duration and convexity.','Explain why convexity improves the estimate.'],
 teach:[
  'Duration measures how sensitive a bond\'s price is to a change in yield. Macaulay duration is the weighted average time to receive the bond\'s cash flows, weighting each payment by its present value. It is measured in years.',
  `A five-year bond with a 5% coupon priced at a 5% yield has a Macaulay duration of ${R(mac,3)} years: less than the maturity because coupons arrive before the end. Modified duration, Macaulay duration divided by (1 + yield), is ${R(md,3)}. It estimates the percentage price change for a one-point change in yield.`,
  `With modified duration of ${R(md,2)}, a rise in yield of one percentage point lowers the price by about ${R(md,2)}%. The exact price at 6% is $${R(p1)} against $${R(p0)}, a fall of ${R(-exact*100,3)}%. The duration estimate (${R(-dOnly*100,3)}%) is slightly too large because price is a curved function of yield.`,
  `Convexity captures the curve. The bond\'s convexity is about ${R(cv,1)}. The second-order adjustment is ½ × convexity × (change in yield)² = ½ × ${R(cv,1)} × 0.0001 = +${R(.5*cv*.0001*100,3)}%. With it, the estimate is ${R(-dc*100,3)}%, almost exactly the true figure.`,
  'Convexity is a good thing for a bondholder: price rises more when yields fall than it falls when yields rise by the same amount. Longer maturity and lower coupons raise both duration and convexity. A portfolio manager matches the duration of assets to liabilities to protect against rate changes.',
  `Worked example: modified duration 4.0, yield up 0.5 percentage points. Estimated price change = −4.0 × 0.5% = −2.0%. Convexity of 20 adds ½ × 20 × 0.005² = +0.025%.`],
 kc:[
  ['Macaulay duration is:','The weighted average time to receive cash flows',['The maturity','The coupon','The yield'],'Measured in years.'],
  ['Modified duration equals:','Macaulay duration ÷ (1 + yield)',['Macaulay × yield','Maturity ÷ 2','Coupon ÷ yield'],'Converts to price sensitivity.'],
  ['A duration of 4 means a 1-point yield rise lowers price by about:','4%',['1%','0.4%','40%'],'Percent price change per point.'],
  ['Convexity makes the duration estimate:','More accurate',['Less accurate','Irrelevant','Wrong'],'Captures curvature.'],
  ['For a bondholder convexity is:','Valuable',['Harmful','Neutral','Illegal'],'Gains exceed losses.'],
  ['Duration is lower than maturity for a coupon bond because:','Coupons arrive before maturity',['Tax','Fees','Yield rises'],'Earlier cash.']],
 case:{title:'Interest rate risk on a Calder bond (fictional)',scenario:'A five-year bond with a 5% annual coupon and $1,000 face is priced at a 5% yield. Test a one-percentage-point rise in the yield. Round to 3 decimals for duration and convexity, 3 decimals for percentages.',
  items:[['Macaulay duration (years)',R(mac,3),'Weighted average time of cash flows.'],['Modified duration',R(md,3),'4.546 ÷ 1.05.'],['Convexity',R(cv,3),'Second-order sensitivity.'],['Exact price at a 6% yield ($)',R(p1,3),'Reprice the bond.'],['Exact price change (%)',P(exact,3),'$957.88 ÷ $1,000 − 1.'],['Duration-only estimate of the price change (%)',P(dOnly,3),'−4.329 × 1%.'],['Estimate with convexity (%)',P(dc,3),'Add ½ × convexity × Δy².'],['Error of the duration-only estimate (percentage points)',R(-err*100,3),'Estimate minus exact change.']],
  w:['In 100 words or fewer: explain to a portfolio manager what duration and convexity tell her about a rate rise.',[['duration',2,'Explains the first-order price estimate.'],['convexity',2,'Explains the correction.'],['action',2,'Notes matching duration to liabilities.']]]},
 x:{brief:'Build a duration sheet in Excel. Put face, coupon, yield, years and the yield shock in blue inputs. Calculate the price with PV, Macaulay duration with DURATION, modified duration with MDURATION, convexity from a cash flow table, the exact price change, the duration estimate and the estimate with convexity. Then change the shock to −1 point and note the exact change; restore +1 point.',
   acc:`Modified duration is ${R(md,3)}; a 1-point rise lowers price by ${R(-exact*100,3)}% against a duration estimate of ${R(-dOnly*100,3)}%.`,key:{sheet:'Model',cells:[{cell:'B11',label:'Modified duration',expected:md,tolerance:{abs:0.005}},{cell:'B14',label:'Exact price change (decimal)',expected:exact,tolerance:{abs:0.0002}}]},scenario:{yieldShock:-.01,expectedPriceChange:f.bondPrice({...o,ytm:.04})/p0-1}},
 exam:{title:'Duration arithmetic',items:[
  ['Modified duration 4.0, yield up 0.5 points. Price change (%)?',-2,'−4.0 × 0.5%.'],
  ['Convexity 20. Second-order term (%)?',0.025,'½ × 20 × 0.005².'],
  ['Estimate with both (%)?',-1.975,'−2.0% + 0.025%.'],
  ['Macaulay 4.2, yield 5%. Modified duration?',R(4.2/1.05,2),'4.2 ÷ 1.05.']],
  w:['In 75 words or fewer: why is duration only an approximation?',[['curve',2,'Explains price is a curved function of yield.'],['size',2,'Notes errors grow with larger yield changes.']]]}});
}

// ---------- Day 185 ----------
{ const s=[.04,.045,.05]; const df=s.map((r,i)=>1/Math.pow(1+r,i+1)); const f11=f.forwardRate(.04,1,.045,2), f21=f.forwardRate(.045,2,.05,3); const price=5*(df[0]+df[1]+df[2])+100*df[2]; const ytm=f.bondYtm({face:100,couponRate:.05,price,n:3}); const corpY=.065; const spr=(corpY-ytm)*10000; const corpPrice=f.bondPrice({face:100,couponRate:.05,ytm:corpY,n:3});
add(185,'The yield curve, forward rates and credit spreads',{kind:'F',skills:['dcm.curve'],
 obj:['Derive discount factors and forward rates from spot rates.','Price a government bond from the spot curve.','Express a corporate bond\'s credit spread over the curve.'],
 teach:[
  'The yield curve shows yields on government bonds of different maturities. Spot rates are the yields on zero-coupon bonds: the annual return for money lent from today until a given date. An upward-sloping curve (longer maturities yield more) is the normal shape.',
  `Spot rates of 4.0% (1 year), 4.5% (2 years) and 5.0% (3 years) give discount factors of ${R(df[0],4)}, ${R(df[1],4)} and ${R(df[2],4)}, each equal to 1 ÷ (1 + spot)^years. A discount factor is the price today of $1 received at that date.`,
  `A forward rate is the rate for a future period implied by the curve. The rate for the second year, the one-year rate one year from now, is (1.045² ÷ 1.04) − 1 = ${R(f11*100)}%. The rate for the third year is (1.05³ ÷ 1.045²) − 1 = ${R(f21*100)}%. Forward rates lie above spot rates when the curve slopes upward.`,
  `Price a bond from the curve by discounting each cash flow at its own spot rate. A three-year government bond with a 5% coupon and face $100 is worth 5 × (${R(df[0],4)} + ${R(df[1],4)} + ${R(df[2],4)}) + 100 × ${R(df[2],4)} = $${R(price)}. Its single yield to maturity is ${R(ytm*100)}%, a weighted average of the spot rates.`,
  `A credit spread is the extra yield a corporate bond pays over a government bond of the same maturity. A corporate bond with the same coupon and maturity that yields 6.5% has a spread of ${R(spr,0)} basis points. At that yield it is worth $${R(corpPrice)}, ${R(price-corpPrice)} below the government bond.`,
  `Worked example: spot rates of 3% (1 year) and 4% (2 years). Forward rate for year 2 = 1.04² ÷ 1.03 − 1 = 5.01%. Discount factor for year 2 = 0.9246.`],
 kc:[
  ['A spot rate is:','The yield on a zero-coupon bond to a given date',['A coupon','A forward','A tax'],'Pure maturity rate.'],
  ['A discount factor equals:','1 ÷ (1 + spot)^years',['1 + spot','Spot ÷ years','Spot × years'],'Price of $1 at that date.'],
  ['A forward rate is:','The rate for a future period implied by the curve',['Today\'s rate','A tax','The coupon'],'From the spot curve.'],
  ['With an upward-sloping curve, forward rates are:','Above spot rates',['Below spot rates','Equal','Zero'],'Longer rates are higher.'],
  ['A credit spread is:','Corporate yield minus government yield',['Government yield','Coupon','Face value'],'Compensation for credit risk.'],
  ['A basis point is:','One hundredth of a percentage point',['One percent','One tenth of a point','Ten points'],'Unit of spread.']],
 case:{title:'Reading the curve for Calder\'s borrowing (fictional)',scenario:'Government spot rates are 4.0% (1 year), 4.5% (2 years) and 5.0% (3 years). A three-year government bond has a 5% annual coupon and $100 face value. A Calder bond with the same coupon and maturity yields 6.5%. Round to 4 decimals for discount factors, 2 elsewhere.',
  items:[['Two-year discount factor',R(df[1],4),'1 ÷ 1.045².'],['Three-year discount factor',R(df[2],4),'1 ÷ 1.05³.'],['Forward rate for year 2 (%)',P(f11),'1.045² ÷ 1.04 − 1.'],['Forward rate for year 3 (%)',P(f21),'1.05³ ÷ 1.045² − 1.'],['Price of the three-year government bond ($)',R(price),'Discount each cash flow at its spot rate.'],['Yield to maturity of the government bond (%)',P(ytm),'Single rate that gives the same price.'],['Calder\'s credit spread (basis points)',R(spr,0),'(6.5% − government YTM) × 10,000.'],['Price of the Calder bond at 6.5% ($)',R(corpPrice),'Discount at 6.5%.']],
  w:['In 100 words or fewer: explain to a client what a forward rate is and why it matters for pricing long-term debt.',[['definition',2,'Defines a forward rate from the curve.'],['implication',2,'Links to the cost of future borrowing.'],['numbers',2,'Uses the 5.0% or 6.0% figures.']]]},
 x:{brief:'Build a curve sheet in Excel. Put the three spot rates, the bond coupon and the corporate yield in blue inputs. Calculate discount factors, forward rates, the bond price from the curve, its YTM with the YIELD or RATE function, the credit spread in basis points and the corporate bond price. Then change the 3-year spot to 5.5% and note the bond price; restore 5.0%.',
   acc:`The government bond is worth $${R(price)}; Calder\'s spread is ${R(spr,0)} basis points.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Bond price from the curve',expected:price,tolerance:{abs:0.02}},{cell:'B14',label:'Credit spread (basis points)',expected:spr,tolerance:{abs:2}}]},scenario:{spot3:.055,expectedPrice:5*(df[0]+df[1]+1/Math.pow(1.055,3))+100/Math.pow(1.055,3)}},
 exam:{title:'Curve arithmetic',items:[
  ['Spot 3% (1 year), 4% (2 years). Forward rate for year 2 (%)?',R((1.04**2/1.03-1)*100),'1.04² ÷ 1.03 − 1.'],
  ['Two-year discount factor?',R(1/1.04**2,4),'1 ÷ 1.04².'],
  ['Corporate yield 6.0%, government 4.5%. Spread (basis points)?',150,'(6.0 − 4.5) × 100.'],
  ['Bond $100 with $5 coupon: PV of year 1 coupon at spot 3% ($)?',R(5/1.03),'$5 ÷ 1.03.']],
  w:['In 75 words or fewer: why is a credit spread larger for riskier borrowers?',[['risk',2,'Explains compensation for default risk.'],['loss',2,'Mentions expected loss or liquidity.']]]}});
}

// ---------- Day 186 ----------
{ const eb=300, da=100, ebit=eb-da, int=60, capex=120, debt=1200, cash=200, eq=800, lease=20; const lev=debt/eb, nlev=(debt-cash)/eb, cov=eb/int, ecov=ebit/int, ccov=(eb-capex)/int, dcap=debt/(debt+eq); const fx=f.fccr(eb,capex,int+lease); const rate=int/debt;
add(186,'Credit ratios: leverage and coverage',{kind:'F',skills:['dcm.ratios'],
 obj:['Calculate the main leverage and coverage ratios used by lenders.','Interpret each ratio and know its limits.','Compare ratios against a typical covenant or rating level.'],
 teach:[
  'Credit analysis asks one question: can the borrower pay interest and repay principal? Ratios give a quick answer. Leverage ratios compare debt with the earnings or capital that support it. Coverage ratios compare earnings or cash with the payments owed.',
  `Take a company with EBITDA of $300 million, depreciation of $100 million (EBIT $200 million), interest of $60 million, capital spending of $120 million, debt of $1,200 million, cash of $200 million and equity of $800 million. Debt ÷ EBITDA is ${R(lev,1)}× and net debt ÷ EBITDA is ${R(nlev,2)}×. Lenders usually quote leverage; below 3× is conservative, above 5× is highly leveraged.`,
  `Coverage: EBITDA ÷ interest is ${R(cov,1)}× and EBIT ÷ interest is ${R(ecov,2)}×. EBIT coverage is stricter because depreciation is a real cost of keeping assets. EBITDA minus capital spending, divided by interest, is ${R(ccov,1)}×, a measure of cash available after investment.`,
  `Debt ÷ capital (debt plus equity) is ${R(dcap*100)}%: more than half the funding is borrowed. The fixed charge coverage ratio adds leases to the payments: (300 − 120) ÷ (60 + 20) = ${R(fx,2)}×. The implied interest rate is 60 ÷ 1,200 = ${R(rate*100)}%.`,
  'No ratio is sufficient. Leverage is a snapshot; coverage depends on earnings that can fall. Compare each ratio with peers and with the business\'s volatility: 4× leverage is manageable for a stable utility and dangerous for a cyclical manufacturer. Look at trends and at definitions, because EBITDA can be adjusted.',
  `Worked example: EBITDA $100, debt $350, cash $50, interest $25. Debt ÷ EBITDA 3.5×; net 3.0×; coverage 4.0×.`],
 kc:[
  ['Leverage ratios compare:','Debt with earnings or capital',['Revenue with cost','Tax with profit','Cash with equity'],'Size of debt relative to support.'],
  ['Coverage ratios compare:','Earnings or cash with payments owed',['Debt with equity','Price with value','Revenue with cost'],'Ability to pay.'],
  ['EBIT coverage is stricter than EBITDA coverage because:','Depreciation is a real cost',['It ignores interest','It ignores tax','It is larger'],'Assets wear out.'],
  ['Net debt equals:','Debt minus cash',['Debt plus cash','Cash minus debt','Debt only'],'Cash offsets debt.'],
  ['A suitable leverage level depends on:','The stability of earnings',['The company name','The tax rate','The number of staff'],'Volatility matters.'],
  ['FCCR includes:','Lease payments in fixed charges',['Dividends only','Tax only','Nothing'],'Broader obligations.']],
 case:{title:'Credit ratios for Calder Industrial (fictional)',scenario:'EBITDA $300 million; depreciation $100 million; interest $60 million; capital spending $120 million; lease payments $20 million; debt $1,200 million; cash $200 million; equity $800 million. Round to 2 decimals.',
  items:[['Debt ÷ EBITDA (x)',R(lev),'$1,200 ÷ $300.'],['Net debt ÷ EBITDA (x)',R(nlev),'$1,000 ÷ $300.'],['EBITDA ÷ interest (x)',R(cov),'$300 ÷ $60.'],['EBIT ÷ interest (x)',R(ecov),'$200 ÷ $60.'],['(EBITDA − capex) ÷ interest (x)',R(ccov),'$180 ÷ $60.'],['Debt ÷ capital (%)',P(dcap),'$1,200 ÷ $2,000.'],['Fixed charge coverage (x)',R(fx),'$180 ÷ $80.'],['Implied interest rate (%)',P(rate),'$60 ÷ $1,200.']],
  w:['In 100 words or fewer: give a lender\'s view of Calder\'s credit strength using three ratios, and say what could change it.',[['ratios',2,'Quotes three ratios correctly.'],['view',2,'Reaches a view on strength.'],['risk',2,'Names an earnings or cash risk.']]]},
 x:{brief:'Build a credit ratio sheet in Excel. Put EBITDA, depreciation, interest, capex, leases, debt, cash and equity in blue inputs. Calculate each of the eight ratios and add a column comparing each with a covenant threshold you enter. Then lower EBITDA to $250 million and note the leverage; restore $300 million.',
   acc:`Leverage is ${R(lev)}x and EBITDA covers interest ${R(cov)}x.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Debt ÷ EBITDA',expected:lev,tolerance:{abs:0.005}},{cell:'B14',label:'EBITDA ÷ interest',expected:cov,tolerance:{abs:0.005}}]},scenario:{ebitda:250,expectedLeverage:debt/250}},
 exam:{title:'Ratio arithmetic',items:[
  ['EBITDA $100, debt $350. Leverage (x)?',3.5,'$350 ÷ $100.'],
  ['Cash $50. Net leverage (x)?',3,'$300 ÷ $100.'],
  ['Interest $25. Coverage (x)?',4,'$100 ÷ $25.'],
  ['EBITDA falls to $80. Leverage (x)?',4.38,'$350 ÷ $80.']],
  w:['In 75 words or fewer: why can the same leverage ratio mean different risk for two companies?',[['volatility',2,'Explains earnings volatility differs.'],['context',2,'Mentions industry or cash conversion.']]]}});
}

// ---------- Day 187 ----------
{ const cfo=220, capex=120, div=30, ffo=200, debt=1200, cfads=250, int=60, prin=90; const fcf=cfo-capex; const ds=int+prin; const dscr=f.dscr(cfads,ds); const ffoD=ffo/debt; const fcfD=fcf/debt; const rcf=(ffo-div)/debt; const yrs=debt/fcf; const dscrDown=f.dscr(cfads*.8,ds); const breakCut=1-ds/cfads;
add(187,'Cash flow credit analysis and the debt service coverage ratio',{kind:'F',skills:['dcm.cashflow'],
 obj:['Calculate free cash flow and cash-flow-based credit ratios.','Compute the debt service coverage ratio (DSCR) and test it under stress.','Estimate years to repay debt from free cash flow.'],
 teach:[
  'Earnings-based ratios can hide cash problems. Credit analysts therefore look at cash flow: how much cash the business generates after capital spending, and how that compares with debt and with scheduled payments.',
  `Free cash flow (FCF) is operating cash flow minus capital spending: 220 − 120 = $${fcf} million. Funds from operations (FFO), cash earnings before working capital changes, are $${ffo} million. FFO ÷ debt is ${R(ffoD*100,1)}%; FCF ÷ debt is ${R(fcfD*100,1)}%. Rating agencies use FFO ÷ debt of 20% or more as a sign of a strong credit.`,
  `Retained cash flow, FFO less dividends, is $170 million, ${R(rcf*100,1)}% of debt. At free cash flow of $${fcf} million, repaying $1,200 million of debt would take ${R(yrs,0)} years: a slow path, though many borrowers refinance rather than repay.`,
  `Term loans are judged by the debt service coverage ratio: cash flow available for debt service (CFADS) divided by interest plus scheduled principal. With CFADS of $${cfads} million and debt service of $${ds} million (interest $${int} million, principal $${prin} million), DSCR is ${R(dscr,2)}×. Lenders often require 1.2× to 1.5×.`,
  `Stress it. If CFADS falls 20%, to $200 million, DSCR is ${R(dscrDown,2)}×. DSCR reaches 1.0× when CFADS falls ${R(breakCut*100,0)}%: beyond that, the borrower cannot meet payments from operations. This breakeven drop is the simplest measure of how much cushion the loan has.`,
  `Worked example: CFADS $120; interest $30; principal $50. Debt service $80; DSCR 1.5×; a 33% fall in CFADS takes DSCR to 1.0×.`],
 kc:[
  ['Free cash flow equals:','Operating cash flow minus capital spending',['EBITDA','Net income','Revenue'],'Cash after investment.'],
  ['DSCR equals:','CFADS ÷ (interest + scheduled principal)',['EBITDA ÷ debt','Debt ÷ equity','Net income ÷ revenue'],'Ability to meet payments.'],
  ['A DSCR of 1.0× means:','Cash flow just covers debt service',['A comfortable margin','Default','No debt'],'No cushion.'],
  ['FFO ÷ debt is a measure of:','Cash earnings relative to debt',['Price','Liquidity only','Tax'],'Rating agency favorite.'],
  ['Stress testing CFADS shows:','The cushion before payments cannot be met',['The price','The tax','The dividend'],'Downside resilience.'],
  ['Retained cash flow is:','FFO less dividends',['FFO plus dividends','Net income','Capex'],'Cash kept in the business.']],
 case:{title:'Cash flow credit analysis of Calder Industrial (fictional)',scenario:'Operating cash flow $220 million; capex $120 million; FFO $200 million; dividends $30 million; debt $1,200 million; CFADS $250 million; interest $60 million; scheduled principal $90 million. Round to 2 decimals.',
  items:[['Free cash flow ($m)',fcf,'$220 − $120.'],['FFO ÷ debt (%)',P(ffoD),'$200 ÷ $1,200.'],['FCF ÷ debt (%)',P(fcfD),'$100 ÷ $1,200.'],['Retained cash flow ÷ debt (%)',P(rcf),'($200 − $30) ÷ $1,200.'],['DSCR (x)',R(dscr),'$250 ÷ $150.'],['Years to repay the debt from FCF',R(yrs,0),'$1,200 ÷ $100.'],['DSCR if CFADS falls 20% (x)',R(dscrDown),'$200 ÷ $150.'],['Fall in CFADS that takes DSCR to 1.0× (%)',P(breakCut),'1 − $150 ÷ $250.']],
  w:['In 100 words or fewer: advise a lender whether the DSCR gives enough protection and what to ask for.',[['assessment',2,'Interprets the DSCR and the stress result.'],['cushion',2,'Quotes the breakeven fall in CFADS.'],['asks',2,'Suggests covenants or amortization changes.']]]},
 x:{brief:'Build a cash flow credit sheet in Excel. Put operating cash flow, capex, FFO, dividends, debt, CFADS, interest and principal in blue inputs. Calculate FCF, the three cash flow ratios, DSCR, years to repay, DSCR under a CFADS stress percentage and the breakeven fall. Then set the stress to 30% and note the DSCR; restore 20%.',
   acc:`DSCR is ${R(dscr)}x; CFADS can fall ${P(breakCut,0)}% before payments are missed.`,key:{sheet:'Model',cells:[{cell:'B14',label:'DSCR',expected:dscr,tolerance:{abs:0.005}},{cell:'B18',label:'Breakeven fall in CFADS (decimal)',expected:breakCut,tolerance:{abs:0.0005}}]},scenario:{stress:.30,expectedDscr:f.dscr(cfads*.7,ds)}},
 exam:{title:'DSCR arithmetic',items:[
  ['CFADS $120, interest $30, principal $50. DSCR (x)?',1.5,'$120 ÷ $80.'],
  ['CFADS falls 20%. DSCR (x)?',1.2,'$96 ÷ $80.'],
  ['Fall that takes DSCR to 1.0× (%)?',R((1-80/120)*100),'1 − $80 ÷ $120.'],
  ['FCF $40, debt $400. Years to repay?',10,'$400 ÷ $40.']],
  w:['In 75 words or fewer: why do lenders prefer DSCR to leverage for term loans?',[['payments',2,'Explains DSCR tests the ability to pay each period.'],['cash',2,'Notes it uses cash flow not earnings.']]]}});
}

// ---------- Day 188 ----------
{ const pd=.02, lgd=.60, ead=1000, yrs=5; const el=f.expectedLoss(pd,lgd,ead); const cum=1-Math.pow(1-pd,yrs); const surv=1-cum; const spread=pd*lgd; const el5=cum*lgd*ead; const elSec=f.expectedLoss(pd,.40,ead); const diff=el-elSec; const port=el*100;
add(188,'Default risk: probability, loss given default and expected loss',{kind:'F',skills:['dcm.expected_loss'],
 obj:['Calculate expected loss from probability of default, loss given default and exposure.','Convert an annual default probability to a multi-year probability.','Link expected loss to the credit spread.'],
 teach:[
  'A lender expects some borrowers to default, and prices loans to cover the loss. Expected loss has three parts: the probability of default (PD), the loss given default (LGD, the share of exposure not recovered), and the exposure at default (EAD).',
  `Expected loss = PD × LGD × EAD. For a $1,000 loan with a 2% annual PD and 60% LGD (40% recovery), expected loss is 0.02 × 0.60 × 1,000 = $${R(el,0)} a year. The same loan, secured so that LGD is 40%, has an expected loss of $${R(elSec,0)}: security is worth $${R(diff,0)} a year per $1,000.`,
  `Default probabilities compound over time. If the annual PD is 2% and independent each year, the chance of surviving five years is 0.98⁵ = ${R(surv*100,2)}%, so the five-year cumulative PD is ${R(cum*100,2)}%, a little less than 5 × 2%. Five-year expected loss on $1,000 is $${R(el5)}.`,
  `The credit spread must at least cover expected loss: PD × LGD = ${R(spread*100,2)}% a year, or ${R(spread*10000,0)} basis points. Real spreads are higher because lenders also want compensation for uncertainty in the loss, for liquidity and for capital tied up. The part above expected loss is the risk premium.`,
  `For a portfolio of 100 such loans of $1,000 each, expected loss is $${R(port,0)} a year, but the actual loss varies from year to year. That variability, not the average, is why lenders hold capital and diversify across borrowers and sectors.`,
  `Worked example: PD 1%, LGD 50%, EAD $500. Expected loss $2.50 a year; fair spread 0.50% (50 basis points).`],
 kc:[
  ['Expected loss equals:','PD × LGD × EAD',['PD + LGD','EAD ÷ PD','PD × EAD'],'Probability times severity times exposure.'],
  ['LGD is:','The share of exposure not recovered',['Probability of default','Interest rate','Coupon'],'One minus recovery rate.'],
  ['Cumulative PD over several years:','Compounds below simple addition',['Is simply the sum','Is zero','Equals LGD'],'Survival is multiplicative.'],
  ['The minimum credit spread to cover expected loss is about:','PD × LGD',['PD ÷ LGD','LGD only','EAD'],'Annual loss per dollar.'],
  ['Security (collateral) mainly reduces:','LGD',['PD only','Tax','EAD to zero'],'Improves recovery.'],
  ['Lenders hold capital because:','Actual losses vary around the expected loss',['Losses are constant','Tax requires it','Spreads are zero'],'Unexpected loss.']],
 case:{title:'Expected loss on a Calder loan (fictional)',scenario:'A $1,000 loan has an annual PD of 2% (independent each year), LGD of 60% unsecured or 40% if secured. Consider a five-year horizon and a portfolio of 100 identical loans. Round to 2 decimals.',
  items:[['Annual expected loss ($)',el,'0.02 × 0.60 × $1,000.'],['Five-year survival probability (%)',P(surv),'0.98⁵.'],['Five-year cumulative PD (%)',P(cum),'1 − 0.98⁵.'],['Minimum annual spread to cover expected loss (%)',P(spread),'2% × 60%.'],['Five-year expected loss ($)',R(el5),'Cumulative PD × LGD × exposure.'],['Annual expected loss if secured, LGD 40% ($)',elSec,'0.02 × 0.40 × $1,000.'],['Annual value of security per loan ($)',diff,'$12 − $8.'],['Annual expected loss on 100 loans ($)',port,'100 × $12.']],
  w:['In 100 words or fewer: explain to a loan officer how to set a minimum margin from expected loss and why the actual margin should be higher.',[['formula',2,'Uses PD times LGD.'],['premium',2,'Explains risk, liquidity and capital costs.'],['numbers',2,'Uses the 120 basis point figure.']]]},
 x:{brief:'Build an expected loss sheet in Excel. Put PD, LGD, EAD, years and the number of loans in blue inputs. Calculate annual expected loss, survival and cumulative PD, the minimum spread, five-year expected loss, the secured comparison and portfolio expected loss. Then change PD to 3% and note the expected loss; restore 2%.',
   acc:`Expected loss is $${R(el,0)} a year; the minimum spread is ${R(spread*10000,0)} basis points.`,key:{sheet:'Model',cells:[{cell:'B8',label:'Annual expected loss',expected:el},{cell:'B10',label:'Five-year cumulative PD (decimal)',expected:cum,tolerance:{abs:0.0002}}]},scenario:{pd:.03,expectedLoss:f.expectedLoss(.03,lgd,ead)}},
 exam:{title:'Expected loss arithmetic',items:[
  ['PD 1%, LGD 50%, EAD $500. Expected loss ($)?',2.5,'0.01 × 0.5 × $500.'],
  ['Fair spread (%)?',0.5,'1% × 50%.'],
  ['Spread in basis points?',50,'0.5% × 10,000.'],
  ['Two-year cumulative PD (%)?',R((1-.99**2)*100),'1 − 0.99².']],
  w:['In 75 words or fewer: why should credit spreads exceed expected loss?',[['premium',2,'Explains the risk premium for uncertainty.'],['capital',2,'Mentions liquidity or capital cost.']]]}});
}

// ---------- Day 189 (consulting) ----------
{ const N=500, y=7; const bondNet=N*(.99-.015); const cpn=N*.065; const bf=[-bondNet]; for(let t=1;t<=y;t++) bf.push(cpn+(t===y?N:0)); const bY=f.irr(bf);
 const loanNet=N*(1-.01); const lf=[-loanNet]; let bal=N; for(let t=1;t<=y;t++){ const i=bal*.065; if(t<y){ lf.push(i+5); bal-=5; } else lf.push(i+bal); } const lY=f.irr(lf); const diff=(bY-lY)*10000; const stress=N*.075;
add(189,'Advising on the debt instrument: bond or term loan',{kind:'C',skills:['con.bond_vs_loan'],
 obj:['Compare the all-in cost of a bond and a term loan including fees and discounts.','Weigh price against flexibility, prepayment and rate risk.','Recommend an instrument with reasons.'],
 teach:[
  'A company needs $500 million for seven years. It can issue a bond or take a term loan, and the headline rates look the same: 6.5%. Which is cheaper, and which is better? The answer needs the all-in cost and the terms.',
  `The bond: a 6.5% fixed coupon, issued at 99.0 (a 1% discount), with underwriting fees of 1.5%. The company receives $${R(bondNet,1)} million for a promise of $${R(cpn,1)} million a year and $500 million at maturity. The all-in yield is ${R(bY*100)}%.`,
  `The loan: floating at SOFR plus 2.5%, with SOFR assumed flat at 4.0% (6.5%), a 1% upfront fee, and 1% annual amortization ($5 million a year) with the rest due in year 7. The company receives $${R(loanNet,0)} million, and the all-in cost is ${R(lY*100)}%. The loan is ${R(diff,0)} basis points cheaper on these assumptions.`,
  `But the loan is floating. If SOFR rises one point, year 1 interest rises from $${R(N*.065,1)} million to $${R(stress,1)} million, an extra $5 million; the bond cost is fixed. The loan can usually be repaid at par at any time, giving flexibility; the bond is often not callable for three years and then costs a premium to redeem.`,
  'Other factors: loans may need covenants and bank relationships, but are quicker to arrange and can be amended; bonds reach a wider investor base, usually have looser covenants and can be larger and longer. A company expecting to prepay or to grow its borrowing may prefer the loan; one that wants fixed cost and long tenor may prefer the bond.',
  `Worked example: bond all-in 7.0% fixed; loan all-in 6.6% floating. Loan is 40 bp cheaper but a 1-point rise in rates makes it 60 bp dearer. Advise on whether the client can bear the rate risk or should swap to fixed.`],
 kc:[
  ['All-in cost includes:','Discounts and fees as well as the coupon',['Only the coupon','Only fees','Only tax'],'True cost of funds.'],
  ['A floating-rate loan exposes the borrower to:','Rate rises',['No risk','Inflation only','Tax'],'Interest cost resets.'],
  ['A bond is often:','Fixed rate with call protection',['Floating always','Callable at once','Cheaper always'],'Common terms.'],
  ['Loans are usually:','Prepayable at par and easier to amend',['Never prepayable','Fixed rate','Public'],'Flexibility.'],
  ['Bonds reach:','A wider investor base',['Only banks','No investors','One lender'],'Capital markets.'],
  ['A client unable to bear rate risk could:','Swap the loan to fixed',['Ignore rates','Borrow more','Cut dividends'],'Hedge.']],
 case:{title:'Financing Marlow Systems: bond or loan? (fictional)',scenario:'Marlow needs $500 million for seven years. Bond: 6.5% fixed coupon, issued at 99.0, fees 1.5%. Loan: SOFR (flat at 4.0%) plus 2.5%, 1% upfront fee, 1% annual amortization with the balance repaid in year 7. Round to 2 decimals ($ million unless stated).',
  items:[['Net proceeds from the bond ($m)',R(bondNet,1),'$500 × (0.99 − 0.015).'],['Annual bond coupon ($m)',R(cpn,1),'$500 × 6.5%.'],['All-in yield of the bond (%)',P(bY),'IRR of net proceeds and cash flows.'],['Net proceeds from the loan ($m)',loanNet,'$500 × 0.99.'],['All-in cost of the loan (%)',P(lY),'IRR including the fee and amortization.'],['Bond minus loan, all-in (basis points)',R(diff,0),'(Bond yield − loan cost) × 10,000.'],['Year 1 loan interest if SOFR rises 1 point ($m)',R(stress,1),'$500 × 7.5%.'],['Extra year 1 interest from the rate rise ($m)',5,'$500 × 1%.']],
  w:['In 100 words or fewer: recommend an instrument to Marlow\'s CFO and say what you would do about rate risk.',[['comparison',2,'Compares all-in cost and flexibility.'],['recommendation',2,'Makes a clear recommendation.'],['rate risk',2,'Mentions a swap or fixed-rate alternative.']]]},
 x:{brief:'Build an instrument comparison in Excel. Put the amount, bond coupon, issue price, fees, loan margin, SOFR, loan fee and amortization in blue inputs. Build cash flow tables for the bond and loan, calculate each all-in IRR, the difference in basis points and the year 1 interest if SOFR rises. Then change SOFR to 5.0% and note the loan cost; restore 4.0%.',
   acc:`The bond costs ${P(bY)}% all-in and the loan ${P(lY)}%, a difference of ${R(diff,0)} basis points.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Bond all-in yield (decimal)',expected:bY,tolerance:{abs:0.0003}},{cell:'B24',label:'Loan all-in cost (decimal)',expected:lY,tolerance:{abs:0.0003}}]},scenario:{sofr:.05,expectedYear1Interest:N*.075}},
 exam:{title:'Instrument arithmetic',items:[
  ['$100 bond issued at 98 with 1% fees. Net proceeds ($)?',97,'$100 × (0.98 − 0.01).'],
  ['Loan fee 1%. Net proceeds on $100 ($)?',99,'$100 × 0.99.'],
  ['Floating loan, rates up 1 point. Extra interest on $100 ($)?',1,'$100 × 1%.'],
  ['Bond all-in 7.0%, loan 6.6%. Loan cheaper by (bp)?',40,'(7.0 − 6.6) × 100.']],
  w:['In 75 words or fewer: why can a loan with a lower all-in cost still be the worse choice?',[['rate risk',2,'Explains floating rates can rise.'],['terms',2,'Mentions covenants or refinancing risk.']]]}});
}

// ---------- Day 190 ----------
{ const P0=300, r=.07; const tla=[.05,.10,.15,.20,.50]; const tlb=[.01,.01,.01,.01,.96]; const bal=[P0]; tla.forEach((a,i)=>bal.push(bal[i]-P0*a)); const walA=tla.reduce((a,x,i)=>a+x*(i+1),0); const walB=tlb.reduce((a,x,i)=>a+x*(i+1),0); const amort1=P0*tla[0]; const bal2=bal[2]; const int3=bal[2]*r; const rep4=P0*(tla[0]+tla[1]+tla[2]+tla[3]); const bullet=P0*tlb[4]; const intB1=P0*r;
add(190,'Term loans: amortization and average life',{kind:'F',skills:['dcm.term_loans'],
 obj:['Build amortization schedules for a Term Loan A and a Term Loan B.','Calculate weighted average life.','Explain who lends each type and why they differ.'],
 teach:[
  'A term loan is a loan for a fixed amount repaid on a schedule. Two structures dominate. A Term Loan A (TLA) is held mainly by banks and amortizes meaningfully over its life. A Term Loan B (TLB) is sold to institutional investors, amortizes only 1% a year, and is repaid mostly in a final bullet.',
  `Suppose both are $300 million at 7%. The TLA repays 5%, 10%, 15%, 20% and 50% of the original amount in years 1 to 5. Year 1 principal is $${R(amort1,0)} million; the balance after year 2 is $${R(bal2,0)} million; year 3 interest on that opening balance is $${R(int3)} million; and $${R(rep4,0)} million has been repaid by the end of year 4, leaving $150 million due in year 5.`,
  `The TLB repays 1% ($3 million) a year and $${R(bullet,0)} million in year 5. Interest in year 1 is $${R(intB1,0)} million on both loans at the start, but the TLB keeps a higher balance for longer, so it pays more interest in total and carries more refinancing risk at maturity.`,
  `Weighted average life (WAL) is the average time to receive principal, weighting each repayment by its timing: for the TLA, 1 × 5% + 2 × 10% + 3 × 15% + 4 × 20% + 5 × 50% = ${R(walA,2)} years; for the TLB, ${R(walB,2)} years. A shorter WAL means lower risk for the lender and usually a lower margin.`,
  'Lenders differ in what they want. Banks value relationships and a steady repayment profile and accept tighter covenants; institutional investors want a higher yield, fewer covenants and an easily traded loan. Borrowers choose between cheaper amortizing debt and flexible, cash-preserving bullet debt.',
  `Worked example: $100 loan, 10% then 90% repayment over two years, rate 8%. WAL = 1 × 0.10 + 2 × 0.90 = 1.9 years; year 2 interest = 8% × $90 = $7.20.`],
 kc:[
  ['A Term Loan A:','Amortizes meaningfully and is held by banks',['Is a bullet','Is unsecured only','Has no interest'],'Repayment from cash flow.'],
  ['A Term Loan B:','Repays mostly at maturity',['Amortizes fully','Has no maturity','Has no rate'],'1% a year plus bullet.'],
  ['Weighted average life is:','Average time to receive principal',['Maturity','Coupon','Yield'],'Weighted by repayments.'],
  ['A shorter WAL means:','Lower risk for the lender',['Higher risk','No interest','Higher tax'],'Principal returns sooner.'],
  ['A TLB borrower faces:','Greater refinancing risk at maturity',['No risk','Lower risk','Zero risk'],'Large bullet.'],
  ['Institutional investors in a TLB want:','Higher yield and fewer covenants',['Lower yield','More covenants','No loans'],'Different needs from banks.']],
 case:{title:'Term Loan A and B for Marlow Systems (fictional)',scenario:'Marlow borrows $300 million at 7% either as a Term Loan A (5%, 10%, 15%, 20%, 50% of the original amount repaid in years 1 to 5) or a Term Loan B (1% a year for four years and the remainder in year 5). Interest is on the opening balance. Round to 2 decimals ($ million unless stated).',
  items:[['TLA principal repaid in year 1 ($m)',amort1,'$300 × 5%.'],['TLA balance after year 2 ($m)',bal2,'$300 − $15 − $30.'],['TLA interest in year 3 ($m)',R(int3),'$255 × 7%.'],['TLA principal repaid by the end of year 4 ($m)',rep4,'$300 × 50%.'],['TLA weighted average life (years)',R(walA),'1×5% + 2×10% + 3×15% + 4×20% + 5×50%.'],['TLB weighted average life (years)',R(walB),'1%×(1+2+3+4) + 96%×5.'],['TLB bullet payment in year 5 ($m)',bullet,'$300 × 96%.'],['Year 1 interest on either loan ($m)',intB1,'$300 × 7%.']],
  w:['In 100 words or fewer: advise Marlow whether a TLA or a TLB suits its cash flows.',[['trade-off',2,'Compares amortization and flexibility.'],['risk',2,'Notes refinancing risk of the bullet.'],['recommendation',2,'Makes a recommendation.']]]},
 x:{brief:'Build a term loan comparison in Excel. Put the principal, rate and the two repayment schedules in blue inputs. Build year-by-year schedules of opening balance, interest, principal and closing balance for each loan, then calculate WAL with SUMPRODUCT and total interest. Then change the rate to 8% and note the TLA interest in year 3; restore 7%.',
   acc:`TLA WAL is ${R(walA)} years and TLB WAL ${R(walB)} years.`,key:{sheet:'Model',cells:[{cell:'B20',label:'TLA weighted average life',expected:walA,tolerance:{abs:0.005}},{cell:'B21',label:'TLB weighted average life',expected:walB,tolerance:{abs:0.005}}]},scenario:{rate:.08,expectedTlaYear3Interest:bal[2]*.08}},
 exam:{title:'Term loan arithmetic',items:[
  ['$100 loan, 10% then 90%. WAL (years)?',1.9,'1 × 0.10 + 2 × 0.90.'],
  ['Rate 8%. Year 2 interest on $90 ($)?',7.2,'$90 × 8%.'],
  ['Year 1 interest on $100 ($)?',8,'$100 × 8%.'],
  ['Total interest ($)?',15.2,'$8 + $7.20.']],
  w:['In 75 words or fewer: why does a longer weighted average life raise a lender\'s risk?',[['time',2,'Explains money is at risk for longer.'],['uncertainty',2,'Notes more time for credit to deteriorate.']]]}});
}

// ---------- Day 191 ----------
{ const commit=200, drawn=60, sofr=.04, margin=.02, fee=.005, ar=150, inv=100; const util=drawn/commit; const int=drawn*(sofr+margin); const cfee=(commit-drawn)*fee; const total=int+cfee; const eff=total/drawn; const bb=ar*.85+inv*.50; const avail=Math.min(commit,bb)-drawn; const full=commit*(sofr+margin);
add(191,'The revolving credit facility: fees, utilization and borrowing base',{kind:'F',skills:['dcm.revolver'],
 obj:['Calculate the cost of a revolving facility including the commitment fee.','Compute utilization and effective cost on the drawn amount.','Apply a borrowing base to find availability.'],
 teach:[
  'A revolving credit facility (revolver) works like a corporate credit card: the company can borrow up to a limit, repay and borrow again. It is used for working capital and liquidity rather than for long-term funding.',
  `The company pays interest only on the drawn amount and a commitment fee on the undrawn amount, because the bank must keep the money available. Take a $200 million facility with $60 million drawn at SOFR (4.0%) plus 2.0%, and a commitment fee of 0.50%. Utilization is ${R(util*100,0)}%.`,
  `Interest is 60 × 6.0% = $${R(int,1)} million. The commitment fee is 140 × 0.50% = $${R(cfee,1)} million. Total cost is $${R(total,1)} million, which is ${R(eff*100)}% of the drawn amount: the commitment fee pushes the effective cost above the stated 6.0%. If fully drawn, the cost is $${R(full,0)} million, or 6.0% of the limit.`,
  `Many revolvers are asset-based: availability is limited by a borrowing base, a percentage of eligible receivables and inventory. At 85% of receivables ($150 million) and 50% of inventory ($100 million) the borrowing base is $${R(bb,1)} million. That is below the commitment, so the borrowing base governs: availability is $${R(bb,1)} million less $${drawn} million drawn, $${R(avail,1)} million.`,
  'The company should size the revolver for peak working capital needs, not average, and watch the commitment fee on unused capacity. Lenders watch the borrowing base closely: a fall in receivables or inventory reduces availability just when the company may need cash.',
  `Worked example: $100 limit, $20 drawn at 7%, fee 0.5%. Interest $1.40; fee $0.40; total $1.80; effective cost 9.0% on the drawn amount.`],
 kc:[
  ['A revolver lets the company:','Borrow, repay and borrow again up to a limit',['Borrow once','Never repay','Issue shares'],'Revolving credit.'],
  ['A commitment fee is charged on:','The undrawn amount',['The drawn amount','Profit','Equity'],'Payment for availability.'],
  ['Effective cost on the drawn amount is higher than the margin because of:','The commitment fee',['Tax','Principal','Depreciation'],'Fee spread over a smaller base.'],
  ['A borrowing base limits availability to:','A percentage of eligible receivables and inventory',['Equity','Revenue','Profit'],'Asset-based lending.'],
  ['Utilization equals:','Drawn ÷ commitment',['Commitment ÷ drawn','Drawn × rate','Fee ÷ rate'],'Share of the limit used.'],
  ['Revolvers should be sized for:','Peak working capital needs',['Average needs','Zero needs','Equity needs'],'Liquidity in the worst month.']],
 case:{title:'The Marlow revolver (fictional)',scenario:'Marlow has a $200 million revolver: SOFR (4.0%) plus 2.0% on drawn amounts and a 0.50% commitment fee on undrawn amounts. $60 million is drawn. The borrowing base is 85% of receivables ($150m) plus 50% of inventory ($100m). Round to 2 decimals ($ million unless stated).',
  items:[['Utilization (%)',P(util),'$60 ÷ $200.'],['Interest on the drawn amount ($m)',R(int,1),'$60 × 6.0%.'],['Commitment fee ($m)',R(cfee,1),'$140 × 0.50%.'],['Total annual cost ($m)',R(total,1),'$3.6 + $0.7.'],['Effective cost on the drawn amount (%)',P(eff),'$4.3 ÷ $60.'],['Borrowing base ($m)',R(bb,1),'$150 × 85% + $100 × 50%.'],['Availability ($m)',R(avail,1),'$177.5 − $60.'],['Annual interest if the facility were fully drawn ($m)',full,'$200 × 6.0%.']],
  w:['In 100 words or fewer: advise Marlow on how to size the revolver and what lenders will monitor.',[['sizing',2,'Sizes for peak needs.'],['costs',2,'Mentions the commitment fee.'],['monitoring',2,'Mentions the borrowing base.']]]},
 x:{brief:'Build a revolver cost sheet in Excel. Put the commitment, drawn amount, SOFR, margin, commitment fee, receivables, inventory and advance rates in blue inputs. Calculate utilization, interest, fee, total cost, effective cost, borrowing base and availability with MIN. Then draw $120 million and note the availability and the effective cost; restore $60 million.',
   acc:`Effective cost is ${P(eff)}% on the drawn amount; availability is $${R(avail,1)} million.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Effective cost (decimal)',expected:eff,tolerance:{abs:0.0003}},{cell:'B15',label:'Availability',expected:avail,tolerance:{abs:0.05}}]},scenario:{drawn:120,expectedAvailability:Math.min(commit,bb)-120}},
 exam:{title:'Revolver arithmetic',items:[
  ['$100 limit, $20 drawn at 7%. Interest ($)?',1.4,'$20 × 7%.'],
  ['Fee 0.5% on $80 undrawn ($)?',0.4,'$80 × 0.5%.'],
  ['Total ($)?',1.8,'$1.40 + $0.40.'],
  ['Effective cost on drawn (%)?',9,'$1.80 ÷ $20.']],
  w:['In 75 words or fewer: why does a borrowing base matter to both borrower and lender?',[['availability',2,'Explains it limits what can be drawn.'],['risk',2,'Notes it ties borrowing to collateral.']]]}});
}

// ---------- Day 192 ----------
{ const sofr=.04, m=.035, flr=.01, oid=98, loan=200; const cpn=sofr+m; const oidD=loan*(100-oid)/100; const conv=(cpn*100+ (100-oid)/4); const exact=f.loanYield({price:oid,coupon:cpn*100,years:5}); const cpnFloor=Math.max(.005,flr)+m; const unfl=.005+m; const ben=cpnFloor-unfl;
add(192,'Pricing a leveraged loan: margin, floor and original issue discount',{kind:'F',skills:['dcm.loan_pricing'],
 obj:['Calculate a floating loan coupon from a benchmark and margin.','Include the original issue discount in the all-in yield.','Explain the effect of a benchmark floor.'],
 teach:[
  'Leveraged loans pay a floating rate: a benchmark (SOFR) plus a margin that reflects the borrower\'s credit. Two other terms change the real price: the original issue discount (OID) and a floor on the benchmark.',
  `With SOFR at ${R(sofr*100,1)}% and a margin of ${R(m*100,1)}%, the coupon is ${R(cpn*100,1)}%. If the loan is issued at 98 (an OID of 2 points), lenders pay $98 for $100 of loan and the borrower receives $98. On a $200 million loan the discount costs the borrower $${R(oidD,0)} million up front.`,
  `Lenders measure the yield including the discount. The market convention assumes a four-year life, so the discount adds OID ÷ 4 = 0.50 points a year: the yield is ${R(conv,1)}%. Using the actual five-year maturity and an exact calculation gives ${R(exact*100)}%. The convention is a simple way to compare loans quickly.`,
  `A floor sets a minimum for the benchmark. With a 1.0% floor, if SOFR falls to 0.5% the loan still pays 1.0% + 3.5% = ${R(cpnFloor*100,1)}% rather than ${R(unfl*100,1)}%. The floor adds ${R(ben*100,1)} point to the coupon in that scenario and protects lenders in a low-rate world; when SOFR is above the floor it has no effect.`,
  'For the borrower, the all-in cost is the margin plus the OID and fees amortized, plus the effect of any floor. Compare loans on the same basis: a loan with a lower margin and a larger OID may cost more than one with a higher margin and par issue.',
  `Worked example: margin 4.0%, OID 1.0 (price 99). Four-year convention yield spread = 4.0% + 0.25% = 4.25% over SOFR. On a $100 million loan the borrower receives $99 million.`],
 kc:[
  ['A leveraged loan coupon is:','Benchmark plus margin',['Fixed only','Margin only','Tax'],'Floating rate.'],
  ['OID means:','The loan is issued below par',['Interest only','Overdraft','Tax discount'],'Original issue discount.'],
  ['The four-year convention spreads the OID over:','Four years',['Maturity exactly','One year','Ten years'],'Market shorthand.'],
  ['A benchmark floor protects:','Lenders when rates are very low',['Borrowers always','Equity','Tax'],'Minimum coupon.'],
  ['A floor has no effect when:','The benchmark is above the floor',['The benchmark is below','Never','Always'],'Not binding.'],
  ['All-in cost for the borrower includes:','Margin, OID, fees and any floor effect',['Only margin','Only fees','Only SOFR'],'True cost.']],
 case:{title:'Pricing the Marlow term loan (fictional)',scenario:'Marlow\'s $200 million term loan is priced at SOFR plus 3.5%, with a 1.0% SOFR floor and an issue price of 98. SOFR is 4.0% today. The loan matures in five years. Round to 2 decimals (percentages as shown).',
  items:[['Coupon at SOFR 4.0% (%)',P(cpn),'4.0% + 3.5%.'],['OID cost to the borrower ($m)',oidD,'$200 × 2%.'],['Four-year convention yield (%)',R(conv),'Base margin plus the OID spread over four years.'],['Exact five-year yield (%)',P(exact),'IRR of price 98 and cash flows.'],['Coupon if SOFR falls to 0.5% with the floor (%)',P(cpnFloor),'1.0% + 3.5%.'],['Coupon if SOFR falls to 0.5% without the floor (%)',P(unfl),'0.5% + 3.5%.'],['Benefit of the floor to lenders in that case (percentage points)',R(ben*100),'4.5% − 4.0%.'],['Cash received by the borrower ($m)',loan*oid/100,'$200 × 98%.']],
  w:['In 100 words or fewer: explain to Marlow\'s CFO the true cost of the loan, covering OID and the floor.',[['all-in',2,'Explains OID increases the all-in yield.'],['floor',2,'Explains the floor effect.'],['comparison',2,'Compares with alternatives on one basis.']]]},
 x:{brief:'Build a loan pricing sheet in Excel. Put SOFR, margin, floor, issue price, amount and maturity in blue inputs. Calculate the coupon with MAX for the floor, the OID cost, the four-year convention yield, the exact yield with the IRR function on the cash flows and the effect of the floor for a SOFR scenario. Then change the issue price to 99 and note the exact yield; restore 98.',
   acc:`Four-year convention yield is ${R(conv)}%; exact yield ${P(exact)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Four-year convention yield (percent)',expected:conv,tolerance:{abs:0.005}},{cell:'B12',label:'Exact yield (decimal)',expected:exact,tolerance:{abs:0.0003}}]},scenario:{issuePrice:99,expectedExactYield:f.loanYield({price:99,coupon:7.5,years:5})}},
 exam:{title:'Loan pricing arithmetic',items:[
  ['Margin 4.0%, price 99. Convention spread (%)?',4.25,'Margin plus the one-point discount spread over four years.'],
  ['$100m loan at 99. Cash received ($m)?',99,'$100 × 99%.'],
  ['Floor 1.0%, SOFR 0.5%, margin 4.0%. Coupon (%)?',5,'1.0% + 4.0%.'],
  ['Same coupon without the floor (%)?',4.5,'0.5% + 4.0%.']],
  w:['In 75 words or fewer: why does OID raise the effective cost of borrowing?',[['proceeds',2,'Explains the borrower gets less than face value.'],['yield',2,'Notes repayment is of full face value.']]]}});
}

// ---------- Day 193 ----------
{ const price=1060, cpn=70, callPx=1030; const ytm=f.bondYtm({couponRate:.07,price,n:10}); const ytc=f.irr([-price,cpn,cpn,cpn,cpn,cpn+callPx]); const ytw=Math.min(ytm,ytc); const save=(.07-.05)*1000; const pvSave=f.pvAnnuity(save,.05,5); const net=pvSave-(callPx-1000);
add(193,'Call provisions: yield to call and yield to worst',{kind:'F',skills:['dcm.callable'],
 obj:['Calculate yield to maturity, yield to call and yield to worst.','Explain why callable bonds trade below non-callable bonds.','Estimate the issuer\'s benefit from calling.'],
 teach:[
  'Many corporate bonds are callable: the issuer may redeem them early at a stated call price, usually after a period of protection. The issuer gains the right to refinance when rates fall, so the bondholder carries reinvestment risk and gives up some of the upside.',
  `A bond with a 7% coupon has ten years left and is callable in five years at 103 ($1,030). The market price is $${price}. Its yield to maturity (YTM) is ${R(ytm*100)}%. Its yield to call (YTC) assumes redemption at $${callPx} after five years: the return that equates $${price} with five coupons of $${cpn} and $${callPx}, ${R(ytc*100)}%.`,
  `Investors evaluate the lower of the two, the yield to worst: ${R(ytw*100)}%. A bond priced above its call price will probably be called, so YTC is the realistic return. A bond priced below the call price is unlikely to be called, so YTM governs.`,
  `For the issuer, calling is valuable if it can refinance cheaper. If it can borrow at 5%, interest saved is (7% − 5%) × $1,000 = $${save} a year; over five years at 5% the present value is $${R(pvSave)}. After paying the $30 call premium, the net benefit is $${R(net)} per bond.`,
  'Because the issuer holds this option, investors demand extra yield or a lower price for callable bonds compared with otherwise identical non-callable bonds. The price is capped near the call price when rates fall (price compression), which is the cost of the embedded option to the holder.',
  `Worked example: price $1,050, coupon 6%, eight years left, callable in 3 years at $1,020. Yield to call is about 4.8% against a YTM near 5.2%; the yield to worst is the lower, 4.8%.`],
 kc:[
  ['A callable bond lets the issuer:','Redeem early at the call price',['Cancel coupons','Raise coupons','Skip repayment'],'Embedded option.'],
  ['Yield to call assumes:','Redemption at the first call date',['Maturity','Default','No coupons'],'Early repayment.'],
  ['Yield to worst is:','The lower of YTM and YTC',['The higher','The coupon','Zero'],'Conservative measure.'],
  ['A bond priced above the call price is likely to:','Be called',['Never be called','Default','Be extended'],'Issuer refinances.'],
  ['Callable bonds usually offer:','Higher yields than non-callable bonds',['Lower yields','No yield','Same yield'],'Compensation for the option.'],
  ['Price compression means:','Price rises slowly as yields fall',['Price rises quickly','Price falls','No price'],'Capped by the call price.']],
 case:{title:'A callable Calder bond (fictional)',scenario:'Calder\'s 7% bond (face $1,000) has ten years remaining and is callable in five years at $1,030. It trades at $1,060. Calder could refinance at 5%. Round to 2 decimals.',
  items:[['Annual coupon ($)',cpn,'$1,000 × 7%.'],['Yield to maturity (%)',P(ytm),'Ten years, price $1,060.'],['Yield to call (%)',P(ytc),'Five coupons and $1,030 at the call date.'],['Yield to worst (%)',P(ytw),'Lower of the two.'],['Call premium over par ($)',30,'$1,030 − $1,000.'],['Annual interest saving from refinancing at 5% ($)',save,'(7% − 5%) × $1,000.'],['PV of five years of savings at 5% ($)',R(pvSave),'$20 × 4.3295.'],['Net benefit of calling per bond after the premium ($)',R(net),'$86.59 − $30.']],
  w:['In 100 words or fewer: explain to an investor why the yield to worst, not the YTM, is the relevant measure for this bond.',[['call',2,'Explains the bond is likely to be called.'],['numbers',2,'Uses YTC versus YTM.'],['risk',2,'Mentions reinvestment risk.']]]},
 x:{brief:'Build a callable bond sheet in Excel. Put the coupon, price, years to maturity, years to call and call price in blue inputs. Calculate YTM and YTC with the RATE function, the yield to worst, and the savings from refinancing at a rate you enter. Then change the price to $1,020 and note the yield to worst; restore $1,060.',
   acc:`YTM is ${P(ytm)}%, yield to call ${P(ytc)}% and yield to worst ${P(ytw)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Yield to call (decimal)',expected:ytc,tolerance:{abs:0.0003}},{cell:'B11',label:'Yield to worst (decimal)',expected:ytw,tolerance:{abs:0.0003}}]},scenario:{price:1020,expectedYtw:Math.min(f.bondYtm({couponRate:.07,price:1020,n:10}),f.irr([-1020,70,70,70,70,1100]))}},
 exam:{title:'Call arithmetic',items:[
  ['Coupon 7%, refinance at 5%. Annual saving per $1,000 ($)?',20,'2% × $1,000.'],
  ['Call premium $30. Net saving over 5 years PV $86.59 ($)?',56.59,'$86.59 − $30.'],
  ['YTM 5.9%, YTC 5.3%. Yield to worst (%)?',5.3,'The lower.'],
  ['Price $1,060 above call price $1,030: called (1 = yes)?',1,'Likely called.']],
  w:['In 75 words or fewer: how does a call option hurt a bondholder?',[['upside',2,'Explains price appreciation is capped.'],['reinvestment',2,'Notes funds must be reinvested at lower rates.']]]}});
}

// ---------- Day 194 ----------
{ const face=1000, cr=20, sp=45, cpn=.03, ytm=.06, n=5, pxM=1050; const convPx=face/cr; const cv=cr*sp; const floor=f.bondPrice({couponRate:cpn,ytm,n}); const opt=pxM-floor; const cprem=pxM/cv-1; const bonds=200000; const shares=bonds*cr/1e6; const dil=shares/(50+shares); const need=face/cr;
add(194,'Convertible bonds: floor, conversion value and dilution',{kind:'F',skills:['dcm.converts'],
 obj:['Calculate conversion price, conversion value and bond floor.','Measure conversion premium and the value of the embedded option.','Estimate dilution if bondholders convert.'],
 teach:[
  'A convertible bond pays a coupon and can be exchanged for a fixed number of shares at the holder\'s option. It combines a bond with a call option on the company\'s shares. Issuers use convertibles to borrow at a low coupon; holders accept the low coupon in exchange for the upside.',
  `Terms: face $1,000, 3% coupon, five years, convertible into 20 shares. The conversion price is $1,000 ÷ 20 = $${R(convPx,0)}. If the shares trade at $45, the conversion value is 20 × $45 = $${R(cv,0)}, below face, so conversion is not yet attractive.`,
  `The bond floor is what the bond would be worth without the conversion right, discounted at a straight-bond yield of 6%: $${R(floor)}. The market price is $${pxM}, so the market is paying $${R(opt)} for the option. The price cannot fall much below the floor unless credit quality worsens, which is why convertibles offer downside protection.`,
  `The conversion premium is the price paid over conversion value: ${R(pxM,0)} ÷ ${R(cv,0)} − 1 = ${R(cprem*100)}%. It shows how much the shares must rise before conversion pays. Conversion is rational only if the conversion value exceeds the bond\'s value as a bond, which happens when the shares trade above $${R(need,0)}.`,
  `Dilution: an issue of 200,000 bonds ($200 million) converts into ${R(shares,1)} million shares. With 50 million existing shares, holders of the new shares own ${R(dil*100)}% of the company after conversion. Analysts therefore treat in-the-money convertibles as equity in diluted share counts.`,
  `Worked example: face $1,000, conversion ratio 10, share price $120. Conversion price $100; conversion value $1,200; if the bond trades at $1,250 the premium is 4.2%.`],
 kc:[
  ['A convertible bond is:','A bond with an option to convert to shares',['A loan only','A share only','A swap'],'Hybrid security.'],
  ['The conversion price equals:','Face value ÷ conversion ratio',['Coupon × ratio','Face × ratio','Price ÷ ratio'],'Price per share on conversion.'],
  ['Bond floor is:','Value as a straight bond',['Conversion value','Share price','Premium'],'Downside protection.'],
  ['Conversion premium measures:','Price paid over conversion value',['Coupon','Tax','Yield'],'How far shares must rise.'],
  ['Why do issuers use convertibles?','Lower coupon in return for the upside',['No coupon','No repayment','No risk'],'Cheaper borrowing.'],
  ['In-the-money convertibles are included in:','Diluted share counts',['Debt only','Revenue','Tax'],'Treated as equity.']],
 case:{title:'A Calder convertible bond (fictional)',scenario:'Calder\'s convertible: face $1,000, 3% coupon, five years, convertible into 20 shares. Calder\'s shares trade at $45 and it has 50 million shares. A straight bond of similar credit yields 6%. The convertible trades at $1,050; $200 million (200,000 bonds) were issued. Round to 2 decimals.',
  items:[['Conversion price ($)',convPx,'$1,000 ÷ 20.'],['Conversion value ($)',cv,'20 × $45.'],['Bond floor ($)',R(floor),'3% coupon discounted at 6%.'],['Value paid for the option ($)',R(opt),'$1,050 − bond floor.'],['Conversion premium (%)',P(cprem),'$1,050 ÷ $900 − 1.'],['Shares issued on full conversion (millions)',shares,'Shares issued: bonds × conversion ratio.'],['Dilution to existing holders (%)',P(dil),'4.0 ÷ 54.0.'],['Share price at which conversion value equals face ($)',need,'$1,000 ÷ 20.']],
  w:['In 100 words or fewer: explain to Calder\'s board the benefits and costs of issuing the convertible rather than straight debt.',[['benefit',2,'Lower coupon.'],['cost',2,'Dilution if converted.'],['judgment',2,'Compares with straight debt.']]]},
 x:{brief:'Build a convertible bond sheet in Excel. Put face, coupon, years, conversion ratio, share price, straight-bond yield, market price, bonds issued and existing shares in blue inputs. Calculate the conversion price, conversion value, bond floor with PV, option value, conversion premium, new shares and dilution. Then change the share price to $60 and note the conversion value; restore $45.',
   acc:`Bond floor is $${R(floor)}; conversion premium ${P(cprem)}%; full conversion dilutes holders by ${P(dil)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Bond floor',expected:floor,tolerance:{abs:0.05}},{cell:'B14',label:'Conversion premium (decimal)',expected:cprem,tolerance:{abs:0.0005}}]},scenario:{sharePrice:60,expectedConversionValue:60*cr}},
 exam:{title:'Convertible arithmetic',items:[
  ['Face $1,000, ratio 10. Conversion price ($)?',100,'$1,000 ÷ 10.'],
  ['Share price $120. Conversion value ($)?',1200,'10 × $120.'],
  ['Bond trades at $1,250. Premium (%)?',R((1250/1200-1)*100),'$1,250 ÷ $1,200 − 1.'],
  ['Share price at which conversion value equals face ($)?',100,'$1,000 ÷ 10.']],
  w:['In 75 words or fewer: why does a convertible offer downside protection?',[['floor',2,'Explains the bond floor limits losses.'],['upside',2,'Notes the option gives upside.']]]}});
}

// ---------- Day 195 (communication) ----------
{ const rev=2000, eb=300, debt=1200, cash=200, undrawn=140, int=60, fcf=100, cov=4.5; const mat=[300,500,400]; const lev=debt/eb, nlev=(debt-cash)/eb, c=eb/int; const liq=cash+undrawn; const liqM=liq/mat[0]; const due2=(mat[0]+mat[1])/debt; const fcfM=fcf/mat[0]; const cush=1-debt/(cov*eb);
add(195,'Writing the credit summary',{kind:'M',skills:['com.credit_summary'],
 obj:['Summarize a borrower\'s credit in a short paragraph with strengths, weaknesses and a conclusion.','Choose the five numbers that matter and place them precisely.','Be direct about the main risk.'],
 teach:[
  'A credit summary opens a credit memo or a lender presentation. A reader should be able to stop after the first paragraph and know whether the credit is acceptable. It has four parts: what the company does, why it can repay, what could stop it, and the conclusion.',
  `Choose numbers that carry the argument. Here: leverage ${R(lev,1)}× (net ${R(nlev,1)}×); EBITDA covers interest ${R(c,1)}×; liquidity of $${liq} million ($${cash} million cash plus $${undrawn} million undrawn revolver); and a maturity profile of $300 million, $500 million and $400 million in the next three years.`,
  `Strengths: stable earnings, covenant cushion of ${R(cush*100,0)}% on EBITDA, and liquidity of ${R(liqM,2)}× next year\'s maturities. Weaknesses: ${R(due2*100,0)}% of debt is due within two years, and free cash flow of $${fcf} million covers only ${R(fcfM*100,0)}% of next year\'s maturity, so the company must refinance.`,
  'Say the risk plainly and name its trigger: "The credit depends on refinancing $800 million of maturities in the next two years; an EBITDA decline of 11% would breach the leverage covenant." A reader will trust a summary that states the main risk in the second sentence rather than the last.',
  'Finish with the conclusion and any conditions: "We view the credit as acceptable subject to extension of the 2027 maturity." Avoid vague words such as "solid" without a number behind them. Do not list every ratio; choose the few that explain the view.',
  `Worked example: "Leverage is 3.0× and coverage 6.0×. A $100 million loan matures next year against cash of $60 million and free cash flow of $30 million, so refinancing is required. Acceptable subject to a one-year extension."`],
 kc:[
  ['A credit summary should let the reader:','Decide whether the credit is acceptable',['Read every ratio','Skip numbers','Find the history'],'First paragraph is the verdict.'],
  ['The main risk should be stated:','Plainly and early',['Late','In a footnote','Never'],'Honesty builds trust.'],
  ['Choose numbers that:','Carry the argument',['Fill space','Are all available','Are the largest'],'Selectivity.'],
  ['A maturity wall is risky because:','Refinancing is required',['Tax is high','Rates fall','EBITDA rises'],'Large repayments soon.'],
  ['A conclusion should:','Give a view and any conditions',['Avoid a view','List ratios','Apologize'],'Actionable.'],
  ['Vague words such as "solid" need:','A number behind them',['An adjective','Nothing','A footnote'],'Be specific.']],
 case:{title:'Credit summary for Calder Industrial (fictional)',scenario:'Revenue $2,000m; EBITDA $300m; debt $1,200m; cash $200m; undrawn revolver $140m; interest $60m; free cash flow $100m. Debt maturities: $300m, $500m and $400m in the next three years. The leverage covenant is 4.5×. Round to 2 decimals.',
  items:[['Debt ÷ EBITDA (x)',R(lev),'$1,200 ÷ $300.'],['EBITDA ÷ interest (x)',R(c),'$300 ÷ $60.'],['Liquidity ($m)',liq,'$200 + $140.'],['Liquidity ÷ next-year maturities (x)',R(liqM),'$340 ÷ $300.'],['Share of debt due within two years (%)',P(due2),'$800 ÷ $1,200.'],['Free cash flow ÷ next-year maturities (x)',R(fcfM),'$100 ÷ $300.'],['EBITDA cushion before breaching 4.5× (%)',P(cush),'1 − $1,200 ÷ (4.5 × $300).'],['Net debt ÷ EBITDA (x)',R(nlev),'$1,000 ÷ $300.']],
  w:['Write the credit summary paragraph (100 words or fewer): strengths, the main risk with its trigger, and the conclusion with a condition.',[['numbers',2,'Uses leverage, coverage and liquidity correctly.'],['risk',2,'States the refinancing risk and a trigger.'],['conclusion',2,'Gives a view and a condition.']]]},
 x:{brief:'Build a credit summary sheet in Excel. Put the financials, the maturity profile and the covenant in blue inputs. Calculate leverage, net leverage, coverage, liquidity, liquidity cover, the share due within two years, FCF cover and the EBITDA cushion. Then lower EBITDA to $270 million and note the cushion; restore $300 million.',
   acc:`Leverage is ${R(lev)}x; liquidity covers next year\'s maturities ${R(liqM)}x; the EBITDA cushion is ${P(cush,0)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Liquidity cover of next-year maturities',expected:liqM,tolerance:{abs:0.005}},{cell:'B15',label:'EBITDA cushion (decimal)',expected:cush,tolerance:{abs:0.0005}}]},scenario:{ebitda:270,expectedCushion:1-debt/(cov*270)}},
 exam:{title:'Credit summary arithmetic',items:[
  ['Debt $300, EBITDA $100. Leverage (x)?',3,'$300 ÷ $100.'],
  ['EBITDA $100, interest $50. Coverage (x)?',2,'$100 ÷ $50.'],
  ['Cash $60, FCF $30, maturity $100. Cash plus FCF as a share of maturity (%)?',90,'($60 + $30) ÷ $100.'],
  ['Refinancing needed ($)?',10,'$100 − $90.']],
  w:['In 75 words or fewer: why state the main risk early in a credit summary?',[['trust',2,'Explains it builds trust.'],['decision',2,'Notes the reader decides quickly.']]]}});
}

// ---------- Day 196 (consulting) ----------
{ const eb=300, exist=900, levCap=4.5, minCov=3.5, rate=.07, cfads=250, minDscr=1.3, n=7; const levMax=levCap*eb; const covMax=(eb/minCov)/rate; const ds=cfads/minDscr; const dscrMax=ds/f.pmt(1,rate,n); const binding=Math.min(levMax,covMax,dscrMax); const extra=binding-exist; const req=300; const short=req-extra; const pf=(exist+req)/eb;
add(196,'Advising on debt capacity',{kind:'C',skills:['con.debt_capacity'],
 obj:['Estimate maximum debt from leverage, coverage and cash flow limits.','Identify the binding constraint.','Advise how to fund the gap between capacity and need.'],
 teach:[
  'A client asks how much it can borrow. There is no single answer: capacity depends on the test applied. The sensible approach is to compute capacity under each test a lender would use and take the lowest.',
  `Take EBITDA of $${eb} million, existing debt of $${exist} million and an interest rate of 7%. Leverage test: a maximum of ${levCap}× EBITDA allows debt of $${R(levMax,0)} million. Coverage test: EBITDA ÷ interest of at least ${minCov}× means interest of at most 300 ÷ 3.5 = $${R(eb/minCov)} million, which is debt of $${R(covMax,0)} million at 7%.`,
  `Cash flow test: cash flow available for debt service of $${cfads} million and a minimum DSCR of ${minDscr}× allow debt service of $${R(ds,1)} million. If debt amortizes over seven years at 7%, the annual payment per dollar borrowed is ${R(f.pmt(1,rate,n),4)}, so maximum debt is $${R(dscrMax,0)} million.`,
  `The binding constraint is the lowest: the cash flow test at $${R(dscrMax,0)} million. After existing debt of $${exist} million, additional capacity is only $${R(extra,0)} million, far less than the leverage test alone would suggest ($${R(levMax-exist,0)} million).`,
  `If the client wants to borrow $${req} million for an acquisition, the shortfall is $${R(short,0)} million. Options: fund the gap with equity, use longer amortization to lower the annual payment, accept a looser DSCR, or phase the spending. Borrowing the full $${req} million would put leverage at ${R(pf,1)}×, within the leverage cap but not within the cash flow test.`,
  `Worked example: EBITDA $100, leverage cap 4×, coverage minimum 3× at 8%. Leverage test $400; coverage test (100 ÷ 3) ÷ 8% = $416.67. Capacity is $400 before any cash flow test.`],
 kc:[
  ['Debt capacity should be computed:','Under each test lenders use and the lowest taken',['Only with leverage','Only with coverage','By guess'],'The binding constraint governs.'],
  ['The coverage test gives maximum debt of:','(EBITDA ÷ minimum coverage) ÷ rate',['EBITDA × rate','Rate ÷ EBITDA','EBITDA ÷ rate only'],'Max interest over the rate.'],
  ['The DSCR test uses:','Debt service including principal',['Interest only','Tax','Dividends'],'Includes amortization.'],
  ['Longer amortization:','Lowers annual debt service and raises DSCR-based capacity',['Raises payments','Has no effect','Ends the loan'],'Spreads principal.'],
  ['A capacity shortfall can be filled with:','Equity or a phased plan',['More debt without limit','Ignoring it','Dividends'],'Other sources.'],
  ['The binding constraint is:','The lowest capacity under any test',['The highest','The average','The leverage test always'],'Governs.']],
 case:{title:'Debt capacity for Marlow Systems (fictional)',scenario:'EBITDA $300m; existing debt $900m; rate 7%; leverage cap 4.5×; minimum EBITDA ÷ interest 3.5×; CFADS $250m; minimum DSCR 1.3×; debt amortizes over seven years. Marlow wants to borrow another $300m for an acquisition. Round to 2 decimals ($ million unless stated).',
  items:[['Maximum debt under the leverage cap ($m)',levMax,'4.5 × $300.'],['Maximum debt under the coverage test ($m)',R(covMax),'($300 ÷ 3.5) ÷ 7%.'],['Maximum debt service under the DSCR test ($m)',R(ds),'$250 ÷ 1.3.'],['Maximum debt under the DSCR test ($m)',R(dscrMax),'Debt service divided by the level seven-year payment per dollar borrowed.'],['Binding maximum debt ($m)',R(binding),'The lowest of the three.'],['Additional capacity after existing debt ($m)',R(extra),'$1,036.40 − $900.'],['Shortfall against the $300m requirement ($m)',R(short),'$300 − $136.40.'],['Leverage if the full $300m were borrowed (x)',R(pf),'$1,200 ÷ $300.']],
  w:['In 100 words or fewer: advise Marlow how much it can borrow and how to fund the rest.',[['capacity',2,'States the binding capacity.'],['gap',2,'Quantifies the shortfall.'],['funding',2,'Suggests equity, amortization or phasing.']]]},
 x:{brief:'Build a debt capacity sheet in Excel. Put EBITDA, existing debt, rate, the three test thresholds, CFADS, amortization years and the requested borrowing in blue inputs. Calculate the capacity under each test with PMT for the DSCR test, the binding capacity with MIN, the additional capacity and the shortfall. Then change the minimum DSCR to 1.2 and note the binding capacity; restore 1.3.',
   acc:`Binding capacity is ${R(binding,0)} ($m); the shortfall against $300 million is ${R(short,0)}.`,key:{sheet:'Model',cells:[{cell:'B15',label:'Binding maximum debt',expected:binding,tolerance:{abs:0.5}},{cell:'B17',label:'Shortfall',expected:short,tolerance:{abs:0.5}}]},scenario:{minDscr:1.2,expectedBinding:Math.min(levMax,covMax,(cfads/1.2)/f.pmt(1,rate,n))}},
 exam:{title:'Debt capacity arithmetic',items:[
  ['EBITDA $100, leverage cap 4×. Maximum debt ($)?',400,'4 × $100.'],
  ['Coverage minimum 3×, rate 8%. Maximum debt ($)?',R(100/3/.08),'($100 ÷ 3) ÷ 8%.'],
  ['Binding capacity ($)?',400,'The lower figure.'],
  ['Existing debt $300. Additional capacity ($)?',100,'$400 − $300.']],
  w:['In 75 words or fewer: why compute debt capacity under several tests?',[['binding',2,'Explains the lowest test governs.'],['lenders',2,'Notes lenders apply different tests.']]]}});
}

// ---------- Day 197 ----------
{ const N=500, old=.07, nw=.055, tax=.25, yrs=5, prem=.02, fee=.01; const sav=N*(old-nw); const savAt=sav*(1-tax); const cost=N*prem+N*fee; const costAt=cost*(1-tax); const dr=nw*(1-tax); const pvSav=f.pvAnnuity(savAt,dr,yrs); const npv=pvSav-costAt; const pb=costAt/savAt; const be=f.goalSeek(r=>f.pvAnnuity(N*(old-r)*(1-tax),r*(1-tax),yrs)-costAt,0.03,.07,0); const npv65=f.pvAnnuity(N*(old-.065)*(1-tax),.065*(1-tax),yrs)-costAt;
add(197,'Refinancing: is it worth replacing existing debt?',{kind:'F',skills:['dcm.refinancing'],
 obj:['Estimate the interest saving from refinancing after tax.','Include call premiums and fees as costs.','Find the NPV and the break-even new rate.'],
 teach:[
  'When rates fall, a company may replace expensive debt with cheaper debt. The saving is real, but so are the costs: a call premium to retire the old debt early, and fees on the new. Refinancing is a capital budgeting decision: discount the savings and compare with the costs.',
  `Suppose $500 million of 7% debt has five years left and can be called at 102 ($10 million premium). New five-year debt costs 5.5% with fees of 1% ($5 million). The pre-tax annual saving is 500 × 1.5% = $${R(sav,1)} million, or $${R(savAt,3)} million after 25% tax.`,
  `Costs are $${R(cost,0)} million before tax and $${R(costAt,2)} million after tax (both premium and fees are deductible in this simplified treatment). Discount the savings at the after-tax cost of the new debt, 5.5% × 0.75 = ${R(dr*100,3)}%, because the savings are as safe as the debt payments. Present value is $${R(pvSav)} million; NPV is $${R(npv)} million.`,
  `Payback is $${R(costAt,2)} million ÷ $${R(savAt,3)} million = ${R(pb,1)} years, well within the five years remaining. The break-even new rate, where NPV is zero, is about ${R(be*100,2)}%: the company gains from refinancing at any rate below that, and loses above it.`,
  `Sensitivity is large: at a new rate of 6.5% the NPV is −$${R(-npv65)} million; the saving is small and the costs dominate. Check also the term: refinancing into a longer loan may add interest later, and moving from floating to fixed (or the reverse) changes risk. Compare like with like.`,
  `Worked example: $100 of 8% debt refinanced at 6%, costs $3, tax 25%, three years. After-tax saving $1.50 a year; PV at 4.5% is $4.12; NPV $4.12 − $2.25 = $1.87.`],
 kc:[
  ['Refinancing is worth doing if:','PV of savings exceeds the costs',['Rates change','Fees are zero','The loan is old'],'A capital budgeting test.'],
  ['The call premium is:','A cost of retiring the old debt',['A saving','A tax','A coupon'],'Paid to bondholders.'],
  ['After-tax savings are discounted at:','The after-tax cost of the new debt',['The old coupon','Zero','Equity cost'],'Matches the risk of the flows.'],
  ['Break-even rate is where:','NPV equals zero',['Payback is zero','Tax is zero','Fees are zero'],'Decision threshold.'],
  ['Refinancing into a longer loan:','May add interest later',['Always saves','Is free','Removes tax'],'Compare like with like.'],
  ['Payback shorter than the remaining life suggests:','Refinancing is likely worthwhile',['It is not','Nothing','Tax rises'],'Costs recovered in time.']],
 case:{title:'Refinancing Marlow\'s notes (fictional)',scenario:'Marlow has $500 million of 7% notes with five years to run, callable at 102. New five-year debt costs 5.5% with a 1% fee. Tax is 25%; premium and fees are tax-deductible. Round to 2 decimals ($ million unless stated).',
  items:[['Annual pre-tax interest saving ($m)',sav,'$500 × (7% − 5.5%).'],['Annual after-tax saving ($m)',R(savAt,3),'$7.5 × 0.75.'],['Call premium plus fees, pre-tax ($m)',cost,'$10 + $5.'],['Costs after tax ($m)',R(costAt,2),'$15 × 0.75.'],['PV of the savings at the after-tax new rate ($m)',R(pvSav),'$5.625 × annuity factor at 4.125%.'],['NPV of refinancing ($m)',R(npv),'PV of savings − after-tax costs.'],['Payback (years)',R(pb),'$11.25 ÷ $5.625.'],['NPV if the new rate were 6.5% ($m)',R(npv65),'Recompute at 6.5%.']],
  w:['In 100 words or fewer: advise Marlow\'s treasurer whether to refinance and how robust the case is.',[['verdict',2,'States the NPV and recommendation.'],['robustness',2,'Mentions the break-even rate.'],['risks',2,'Notes term, fixed versus floating or timing.']]]},
 x:{brief:'Build a refinancing model in Excel. Put the amount, old rate, new rate, call premium, fee, tax and years in blue inputs. Calculate annual savings, after-tax savings, costs, PV of savings with PV, NPV and payback. Use Goal Seek to find the break-even new rate. Then change the new rate to 6.5% and note the NPV; restore 5.5%.',
   acc:`NPV of refinancing is ${R(npv)} ($m); break-even new rate ${R(be*100,2)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'NPV of refinancing',expected:npv,tolerance:{abs:0.05}},{cell:'B16',label:'Break-even new rate (decimal)',expected:be,tolerance:{abs:0.0005}}]},scenario:{newRate:.065,expectedNpv:npv65}},
 exam:{title:'Refinancing arithmetic',items:[
  ['$100 of 8% debt refinanced at 6%. Pre-tax saving ($)?',2,'$100 × 2%.'],
  ['Tax 25%. After-tax saving ($)?',1.5,'$2 × 0.75.'],
  ['Costs $3 pre-tax. After tax ($)?',2.25,'$3 × 0.75.'],
  ['Payback (years)?',1.5,'$2.25 ÷ $1.50.']],
  w:['In 75 words or fewer: why can refinancing at a lower rate still lose value?',[['costs',2,'Explains premiums and fees can exceed savings.'],['time',2,'Notes short remaining life limits savings.']]]}});
}

// ---------- Day 198 ----------
{ const spots=[.04,.045,.05]; const dfs=spots.map((r,i)=>1/Math.pow(1+r,i+1)); const sw=f.swapFixedRate(dfs); const ann=dfs.reduce((a,b)=>a+b,0); const margin=.02; const allIn=sw+margin; const old=.045; const val=(sw-old)*ann*100; const val200=val*2; const sofr1=.055; const settle=sofr1-sw;
add(198,'Interest rate swaps: converting floating to fixed',{kind:'F',skills:['dcm.swaps'],
 obj:['Calculate the fixed rate of a par interest rate swap from discount factors.','Show how a swap fixes the cost of floating-rate debt.','Value an existing swap when market rates have changed.'],
 teach:[
  'An interest rate swap exchanges interest payments between two parties on an agreed notional amount, with no exchange of principal. In the most common swap, one party pays a fixed rate and receives a floating rate (SOFR); the other does the reverse.',
  `A borrower with floating-rate debt at SOFR plus 2% can fix its cost by entering a pay-fixed, receive-SOFR swap. The SOFR it receives offsets the SOFR it pays on the loan, leaving it paying the swap fixed rate plus the 2% margin. On a three-year swap with the curve from earlier lessons (spot rates 4.0%, 4.5%, 5.0%), the par fixed rate is (1 − DF₃) ÷ ΣDF = (1 − ${R(dfs[2],4)}) ÷ ${R(ann,4)} = ${R(sw*100)}%.`,
  `The borrower\'s all-in fixed cost is therefore ${R(sw*100)}% + 2.00% = ${R(allIn*100)}%. If SOFR rises one point, an unhedged borrower pays one point more per $100 of debt; the hedged borrower pays the same. If SOFR falls the hedged borrower gives up the saving: a swap trades rate risk for certainty.`,
  `A swap settles each period on the net difference. If SOFR in year 1 is 5.5% and the fixed rate is ${R(sw*100)}%, the pay-fixed party receives ${R(settle*100)} per $100 notional. A swap has no value at inception (the fixed rate is set so that it is fair), but after rates move it gains or loses value.`,
  `Value an existing swap: suppose the company entered a three-year pay-fixed swap earlier at 4.5%, and the market rate is now ${R(sw*100)}%. It pays less than the market, so the swap is worth (${R(sw*100)}% − 4.50%) × ${R(ann,4)} × 100 = $${R(val)} per $100 notional, or $${R(val200)} million on $200 million.`,
  `Worked example: market par rate 5.0%, annuity factor 2.7; existing swap at 4.0%. Value = 1.0% × 2.7 × 100 = $2.70 per $100 of notional.`],
 kc:[
  ['An interest rate swap exchanges:','Interest payments, not principal',['Principal','Shares','Tax'],'Notional is not exchanged.'],
  ['To fix floating-rate debt, a borrower:','Pays fixed and receives floating',['Pays floating','Receives fixed','Does nothing'],'The SOFR legs offset.'],
  ['A par swap has value at inception of:','Zero',['The notional','The fee','The coupon'],'Fixed rate is fair.'],
  ['The par swap rate equals:','(1 − last discount factor) ÷ sum of discount factors',['The average spot','The last spot','SOFR'],'Equates PV of both legs.'],
  ['A hedged borrower gives up:','The benefit of a fall in rates',['Principal','Tax','Fees only'],'Certainty has a price.'],
  ['An existing pay-fixed swap gains when:','Market swap rates rise above its fixed rate',['Rates fall','Tax rises','Margins fall'],'It pays less than the market.']],
 case:{title:'Hedging Marlow\'s floating-rate loan (fictional)',scenario:'Marlow has floating-rate debt at SOFR plus 2.0% and wants to fix its cost with a three-year pay-fixed swap. Spot rates are 4.0%, 4.5% and 5.0% for one to three years. An older swap pays fixed at 4.5%. Notional for valuation is $200 million. Round to 2 decimals (percentages as shown).',
  items:[['Three-year annuity factor (sum of discount factors)',R(ann,4),'0.9615 + 0.9157 + 0.8638.'],['Par swap fixed rate (%)',P(sw),'(1 − 0.8638) ÷ 2.7410.'],['Marlow\'s all-in fixed cost after the swap (%)',P(allIn),'Swap rate + 2.00% margin.'],['Increase in unhedged cost if SOFR rises one point (per $100)',1,'One point on $100.'],['Increase in hedged cost if SOFR rises one point (per $100)',0,'The swap offsets the move.'],['Value of the older swap per $100 notional ($)',R(val),'(Par swap rate − 4.50%) × annuity factor × 100.'],['Value of the older swap on $200 million ($m)',R(val200),'Per $100 value × 2.'],['Year 1 net settlement if SOFR is 5.5% (per $100)',R(settle*100),'5.5 − fixed rate.']],
  w:['In 100 words or fewer: explain to Marlow\'s CFO what the swap achieves and what it costs.',[['mechanism',2,'Explains pay-fixed offsets SOFR.'],['cost',2,'Notes giving up savings if rates fall.'],['numbers',2,'Uses the all-in fixed cost.']]]},
 x:{brief:'Build a swap sheet in Excel. Put the spot rates, loan margin, existing swap rate and notional in blue inputs. Calculate discount factors, the annuity factor, the par swap rate, the all-in fixed cost, the value of the older swap and a settlement table for a SOFR scenario. Then change the 3-year spot to 5.5% and note the par swap rate; restore 5.0%.',
   acc:`Par swap rate is ${P(sw)}%; Marlow\'s all-in fixed cost is ${P(allIn)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Par swap rate (decimal)',expected:sw,tolerance:{abs:0.0002}},{cell:'B13',label:'Older swap value per $100',expected:val,tolerance:{abs:0.02}}]},scenario:{spot3:.055,expectedSwapRate:f.swapFixedRate([dfs[0],dfs[1],1/Math.pow(1.055,3)])}},
 exam:{title:'Swap arithmetic',items:[
  ['Market par rate 5.0%, existing swap pays 4.0%, annuity factor 2.7. Value per $100 ($)?',2.7,'1.0% × 2.7 × 100.'],
  ['Loan margin 2.0%, swap rate 5.0%. All-in fixed cost (%)?',7,'5.0% + 2.0%.'],
  ['SOFR 5.5%, fixed 5.0%. Net received per $100 ($)?',0.5,'5.5 − 5.0.'],
  ['SOFR 4.0%, fixed 5.0%. Net paid per $100 ($)?',1,'5.0 − 4.0.']],
  w:['In 75 words or fewer: when might a company choose not to hedge floating-rate debt?',[['view',2,'Mentions expecting rates to fall.'],['cost',2,'Mentions the cost or cash flow resilience.']]]}});
}

// ---------- Day 199 (consulting) ----------
{ const debt=1200, fl=900, fx=300, eb=300, mFl=.07, rFx=.06, minCov=3.5; const intFl=fl*mFl, intFx=fx*rFx; const int=intFl+intFx; const cov=eb/int; const shock=.02; const int2=int+fl*shock; const cov2=eb/int2; const maxInt=eb/minCov; const allowed=maxInt-int; const maxUnh=allowed/shock; const hedge=fl-maxUnh; const ratio=hedge/fl;
add(199,'Recommending a hedging policy',{kind:'C',skills:['con.hedging'],
 obj:['Measure how a rate rise affects interest cost and covenant coverage.','Find the minimum hedge that keeps coverage above the covenant under a stress.','Recommend a hedge ratio with reasons.'],
 teach:[
  'A client with a mix of fixed and floating debt asks whether to hedge. The answer is a number, and it comes from the covenants and cash flow the business must protect.',
  `Debt is $${debt} million: $${fl} million floating at SOFR plus 3% (7% today) and $${fx} million fixed at 6%. Interest is $${R(intFl,0)} million on the floating part and $${R(intFx,0)} million on the fixed part, $${R(int,0)} million in total. With EBITDA of $${eb} million, coverage is ${R(cov,2)}× against a covenant minimum of ${minCov}×.`,
  `Stress it. If SOFR rises two points, floating interest rises by 900 × 2% = $${R(fl*shock,0)} million, total interest becomes $${R(int2,0)} million and coverage falls to ${R(cov2,2)}×: a covenant breach. The unhedged position is therefore not acceptable.`,
  `Compute the hedge. At the covenant, maximum interest is 300 ÷ 3.5 = $${R(maxInt,2)} million. Headroom over current interest is $${R(allowed,2)} million, which allows ${R(maxUnh,0)} million of unhedged floating debt to absorb a two-point rise (4.71 ÷ 2%). The rest, $${R(hedge,0)} million, must be hedged: a hedge ratio of ${R(ratio*100,0)}% of floating debt.`,
  'Choose the instrument: a swap fixes the rate fully but gives up falls; an interest rate cap (an option) protects against rises and keeps the benefit of falls, at an upfront premium. A combination is common. Review the policy as the debt and covenants change, and consider the opportunity cost if rates fall.',
  `Worked example: interest $50 now; EBITDA $150; covenant 3.0× so maximum interest is $50. No headroom, so any rise breaches: hedge 100% of the floating debt, or renegotiate the covenant.`],
 kc:[
  ['A hedge ratio is:','The share of floating debt that is fixed or capped',['Debt ÷ EBITDA','Tax rate','Coupon'],'How much risk is covered.'],
  ['The minimum hedge is set by:','The covenant under a stress scenario',['Guess','The lowest rate','Tax'],'Protect what must be protected.'],
  ['A swap fixes the rate but:','Gives up the benefit of falling rates',['Raises debt','Removes tax','Costs principal'],'Certainty versus opportunity.'],
  ['An interest rate cap:','Protects against rises and keeps the benefit of falls',['Fixes the rate','Costs nothing','Is a loan'],'An option with a premium.'],
  ['Interest cover falls when:','Floating rates rise and debt is unhedged',['Rates fall','EBITDA rises','Debt is repaid'],'Higher interest cost.'],
  ['The policy should be reviewed:','As debt and covenants change',['Never','Every 20 years','Only at default'],'Ongoing risk management.']],
 case:{title:'A hedging policy for Marlow Systems (fictional)',scenario:'Marlow has $1,200 million of debt: $900m floating at 7% and $300m fixed at 6%. EBITDA is $300m; the coverage covenant is 3.5×. Test a two-point rise in SOFR. Round to 2 decimals ($ million unless stated).',
  items:[['Current annual interest ($m)',R(int),'$63 + $18.'],['Current interest cover (x)',R(cov),'$300 ÷ $81.'],['Interest after a two-point SOFR rise ($m)',R(int2),'$81 + $18.'],['Interest cover after the rise (x)',R(cov2),'$300 ÷ $99.'],['Maximum interest at the covenant ($m)',R(maxInt),'$300 ÷ 3.5.'],['Maximum unhedged floating debt ($m)',R(maxUnh),'($85.71 − $81) ÷ 2%.'],['Minimum floating debt to hedge ($m)',R(hedge),'$900 − $235.71.'],['Hedge ratio (%)',P(ratio),'$664.29 ÷ $900.']],
  w:['In 100 words or fewer: recommend a hedging policy to the CFO with the percentage to hedge and the instrument.',[['ratio',2,'States a hedge ratio near the model.'],['instrument',2,'Compares a swap with a cap.'],['trade-off',2,'Mentions the cost if rates fall.']]]},
 x:{brief:'Build a hedging model in Excel. Put floating and fixed debt, the floating margin, SOFR shock, EBITDA and the covenant in blue inputs. Calculate current and stressed interest and coverage, maximum interest at the covenant, maximum unhedged floating debt, the minimum hedge and the hedge ratio. Then change the shock to 3 points and note the minimum hedge; restore 2.',
   acc:`Hedge at least $${R(hedge,0)} million (${P(ratio,0)}%) of the floating debt.`,key:{sheet:'Model',cells:[{cell:'B15',label:'Minimum hedge',expected:hedge,tolerance:{abs:0.5}},{cell:'B16',label:'Hedge ratio (decimal)',expected:ratio,tolerance:{abs:0.0005}}]},scenario:{shock:.03,expectedHedge:fl-(maxInt-int)/.03}},
 exam:{title:'Hedging arithmetic',items:[
  ['Floating debt $200, rates up 2 points. Extra interest ($)?',4,'$200 × 2%.'],
  ['EBITDA $150, covenant 3.0×. Maximum interest ($)?',50,'$150 ÷ 3.'],
  ['Current interest $48. Headroom ($)?',2,'$50 − $48.'],
  ['Maximum unhedged floating debt for a 2-point rise ($)?',100,'$2 ÷ 2%.']],
  w:['In 75 words or fewer: why is a covenant a better guide to hedging than an opinion on rates?',[['certainty',2,'Explains a breach is costly and certain.'],['forecast',2,'Notes rate forecasts are unreliable.']]]}});
}

// ---------- Day 200 ----------
{ const rep=280, restr=15, sbc=10, syn=20, capPct=.10, debt=1400, maxLev=4.5; const pre=rep+restr+sbc; const cap=pre*capPct; const allowed=Math.min(syn,cap); const cov=pre+allowed; const levCov=debt/cov, levRep=debt/rep; const minE=debt/maxLev; const cush=1-minE/cov; const levNo=debt/pre;
add(200,'Covenant EBITDA: definitions and add-backs',{kind:'F',skills:['dcm.covenant_ebitda'],
 obj:['Calculate covenant EBITDA from reported EBITDA using permitted add-backs.','Apply a cap on pro forma synergy add-backs.','Measure the leverage covenant on covenant EBITDA versus reported EBITDA.'],
 teach:[
  'Credit agreements define EBITDA for covenant purposes, and the definition is rarely the same as reported EBITDA. Borrowers negotiate add-backs for items they say are one-time or non-cash. Each add-back raises covenant EBITDA and so lowers measured leverage; lenders resist unlimited add-backs.',
  `Start with reported EBITDA of $${rep} million. Permitted add-backs include restructuring costs ($${restr} million) and non-cash stock compensation ($${sbc} million): EBITDA before synergies is $${pre} million. A third add-back is pro forma run-rate cost synergies from an acquisition ($${syn} million expected), usually capped, here at 10% of EBITDA before synergies: a cap of $${R(cap,1)} million.`,
  `The $${syn} million is below the cap, so it is allowed in full. Covenant EBITDA is ${pre} + ${allowed} = $${cov} million. With debt of $${debt} million, covenant leverage is ${R(levCov,2)}×, within the 4.5× maximum, while leverage on reported EBITDA is ${R(levRep,2)}×, which would breach the covenant. The definition decides whether the borrower is in compliance.`,
  `The cushion on covenant EBITDA is thin: EBITDA can fall to 1,400 ÷ 4.5 = $${R(minE,2)} million, a fall of only ${R(cush*100,1)}%. If the synergies are not delivered and lenders later disallow the add-back, EBITDA would be $${pre} million and leverage ${R(levNo,2)}×, a breach.`,
  'Analysts should read the definition, not just the ratio. Check which add-backs are uncapped, whether synergy add-backs expire if not realized, and whether the definition lets the borrower add back costs that look recurring. Aggressive definitions flatter covenants and weaken lender protection.',
  `Worked example: reported EBITDA $100, restructuring $5, synergies $12 with a cap of 10% of $105 = $10.5. Covenant EBITDA = 105 + 10.5 = $115.50; debt $450 gives 3.90× against 4.50× on reported EBITDA.`],
 kc:[
  ['Covenant EBITDA often differs from reported EBITDA because of:','Negotiated add-backs',['Tax','Share price','Depreciation only'],'Defined in the agreement.'],
  ['An add-back cap limits:','How much of an item can be added',['Interest','Tax','Debt'],'Protects lenders.'],
  ['Larger add-backs make measured leverage:','Lower',['Higher','Unchanged','Negative'],'Bigger denominator.'],
  ['Why do analysts read the definition?','The definition decides compliance',['It is long','Names','Tax'],'Not just the ratio.'],
  ['Synergy add-backs are risky because:','The synergies may not be delivered',['They are tax','They are cash','They are certain'],'Forecast items.'],
  ['The EBITDA cushion is:','How far covenant EBITDA can fall before breach',['Cash','Debt','Tax'],'Safety margin.']],
 case:{title:'Covenant EBITDA for Marlow Systems (fictional)',scenario:'Reported EBITDA $280m; permitted add-backs: restructuring $15m, non-cash stock compensation $10m, and pro forma synergies of $20m capped at 10% of EBITDA before synergies. Debt is $1,400m; the covenant maximum is 4.5×. Round to 2 decimals ($ million unless stated).',
  items:[['EBITDA before synergies ($m)',pre,'$280 + $15 + $10.'],['Cap on the synergy add-back ($m)',R(cap,1),'10% × $305.'],['Synergy add-back allowed ($m)',allowed,'Lower of $20 and the cap.'],['Covenant EBITDA ($m)',cov,'$305 + $20.'],['Leverage on covenant EBITDA (x)',R(levCov),'$1,400 ÷ $325.'],['Leverage on reported EBITDA (x)',R(levRep),'$1,400 ÷ $280.'],['EBITDA cushion before breach (%)',P(cush),'1 − ($1,400 ÷ 4.5) ÷ $325.'],['Leverage if the synergy add-back were disallowed (x)',R(levNo),'$1,400 ÷ $305.']],
  w:['In 100 words or fewer: explain to a lender why covenant leverage is 4.3× while reported leverage is 5.0×, and what you would negotiate.',[['definition',2,'Explains the add-backs.'],['risk',2,'Notes the thin cushion or synergy risk.'],['negotiation',2,'Suggests tighter caps or expiry.']]]},
 x:{brief:'Build a covenant EBITDA schedule in Excel. Put reported EBITDA, add-backs, the synergy amount and cap percentage, debt and the covenant in blue inputs. Calculate EBITDA before synergies, the cap, the allowed add-back with MIN, covenant EBITDA, both leverage ratios, the cushion and the leverage without synergies. Then change the synergies to $40 million and note covenant EBITDA; restore $20 million.',
   acc:`Covenant EBITDA is ${cov} ($m); covenant leverage ${R(levCov)}x versus ${R(levRep)}x reported.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Covenant EBITDA',expected:cov},{cell:'B14',label:'Covenant leverage',expected:levCov,tolerance:{abs:0.01}}]},scenario:{synergies:40,expectedCovenantEbitda:pre+Math.min(40,cap)}},
 exam:{title:'Covenant EBITDA arithmetic',items:[
  ['Reported $100, restructuring $5. EBITDA before synergies ($)?',105,'$100 + $5.'],
  ['Cap 10%. Cap ($)?',10.5,'10% × $105.'],
  ['Synergies $12. Allowed ($)?',10.5,'Capped.'],
  ['Covenant EBITDA ($)?',115.5,'$105 + $10.50.']],
  w:['In 75 words or fewer: why do lenders cap add-backs?',[['flattering',2,'Explains add-backs flatter covenants.'],['protection',2,'Notes caps preserve protection.']]]}});
}

// ---------- Day 201 (communication) ----------
{ const ev=2400, sec=900, tot=1500, eb=300, int=100, pay=150, eb3=340; const ltvS=sec/ev, ltvT=tot/ev, cush=1-ltvT; const levT=tot/eb, levS=sec/eb, cov=eb/int; const d3=tot-3*pay, lev3=d3/eb3;
add(201,'Presenting to lenders: the key messages',{kind:'M',skills:['com.lender_pres'],
 obj:['Build a lender presentation around three messages supported by numbers.','Present loan-to-value, leverage and deleveraging clearly.','Anticipate the questions lenders will ask.'],
 teach:[
  'A lender presentation is a sales document with an audience of sceptics. Lenders want to know three things: how they get repaid, what protects them if things go wrong, and what could go wrong. The strongest presentations answer in that order, each backed by a number on one slide.',
  `Message 1: strong asset cover. Enterprise value is $${ev} million; the senior secured debt of $${sec} million is ${R(ltvS*100,1)}% of value, total debt of $${tot} million ${R(ltvT*100,1)}%, leaving an equity cushion of ${R(cush*100,1)}%. Value can fall by more than a third before total debt is impaired.`,
  `Message 2: manageable leverage and coverage. Total leverage is ${R(levT,1)}× EBITDA of $${eb} million, senior secured leverage ${R(levS,1)}×, and EBITDA covers interest of $${int} million ${R(cov,1)}×. Show how these compare with peers; leverage that looks high alone may be typical for the sector.`,
  `Message 3: a credible path to lower leverage. Repaying $${pay} million a year reduces debt to $${d3} million in year 3; with EBITDA growing to $${eb3} million, leverage falls to ${R(lev3,2)}×. State the assumptions behind the growth and show a downside case.`,
  'Prepare for the questions: what happens if EBITDA falls 15%? How much covenant headroom is there? What are the maturities? How are suppliers and customers affected by a downturn? Have the answers ready in numbers. A presentation that hides its weakest point loses credibility; state it and explain the mitigation.',
  `Worked example: EV $1,000, secured debt $400 (40%), total debt $600 (60%), EBITDA $150, leverage 4.0×, repaying $50 a year takes debt to $450 in year 3; EBITDA $170 gives 2.65×.`],
 kc:[
  ['A lender presentation should answer:','How lenders are repaid and protected',['The history','Tax','Staffing'],'Core questions.'],
  ['Loan-to-value equals:','Debt ÷ enterprise value',['EV ÷ debt','Debt ÷ EBITDA','EBITDA ÷ interest'],'Asset cover.'],
  ['An equity cushion is:','The share of value below the debt claims',['Cash','Profit','Tax'],'Value that absorbs losses first.'],
  ['The deleveraging path should:','State assumptions and show a downside',['Hide risk','Use only upside','Skip numbers'],'Credibility.'],
  ['The weakest point should be:','Stated with a mitigation',['Hidden','Ignored','Deleted'],'Honesty wins trust.'],
  ['Three key messages work because:','Lenders remember a few clear points',['They are short','They are required','They are cheap'],'Clarity.']],
 case:{title:'The Marlow lender presentation (fictional)',scenario:'Enterprise value $2,400m; senior secured debt $900m; total debt $1,500m; EBITDA $300m; interest $100m. Debt repayment of $150m a year; year 3 EBITDA $340m. Round to 2 decimals.',
  items:[['Senior secured loan-to-value (%)',P(ltvS),'$900 ÷ $2,400.'],['Total loan-to-value (%)',P(ltvT),'$1,500 ÷ $2,400.'],['Equity cushion (%)',P(cush),'1 − 62.5%.'],['Total debt ÷ EBITDA (x)',R(levT),'$1,500 ÷ $300.'],['Senior secured debt ÷ EBITDA (x)',R(levS),'$900 ÷ $300.'],['EBITDA ÷ interest (x)',R(cov),'$300 ÷ $100.'],['Debt at the end of year 3 ($m)',d3,'$1,500 − 3 × $150.'],['Leverage at the end of year 3 (x)',R(lev3),'$1,050 ÷ $340.']],
  w:['Write the three key messages for the lender presentation (100 words or fewer), each with one number.',[['asset cover',2,'Uses loan-to-value or the cushion.'],['leverage',2,'Uses leverage and coverage.'],['path',2,'Uses the year 3 leverage figure.']]]},
 x:{brief:'Build a lender summary sheet in Excel. Put EV, secured debt, total debt, EBITDA, interest, annual repayment and year 3 EBITDA in blue inputs. Calculate both LTVs, the cushion, leverage, coverage, year 3 debt and leverage. Then lower EV to $2,000 million and note the cushion; restore $2,400 million.',
   acc:`Total LTV is ${P(ltvT)}%; leverage falls to ${R(lev3)}x by year 3.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Total loan-to-value (decimal)',expected:ltvT,tolerance:{abs:0.0005}},{cell:'B18',label:'Year 3 leverage',expected:lev3,tolerance:{abs:0.01}}]},scenario:{enterpriseValue:2000,expectedCushion:1-tot/2000}},
 exam:{title:'Lender presentation arithmetic',items:[
  ['EV $1,000, secured debt $400. Secured LTV (%)?',40,'$400 ÷ $1,000.'],
  ['Total debt $600. Total LTV (%)?',60,'$600 ÷ $1,000.'],
  ['Debt after 3 years of $50 repayment ($)?',450,'$600 − $150.'],
  ['EBITDA $170. Leverage (x)?',2.65,'$450 ÷ $170.']],
  w:['In 75 words or fewer: why lead a lender presentation with how lenders are repaid?',[['priority',2,'Explains it is the lender\'s main question.'],['credibility',2,'Notes it builds credibility.']]]}});
}

// ---------- Day 202 ----------
{ const pool=1000; const tr=[{name:'Senior',amount:850},{name:'Mezzanine',amount:100},{name:'Equity',amount:50}]; const loss=l=>f.waterfall(pool*(1-l),tr); const w3=loss(.03), w8=loss(.08), w18=loss(.18); const eqLoss3=1-w3[2].recovery; const mzLoss8=1-w8[1].recovery; const srLoss8=1-w8[0].recovery; const srLoss18=1-w18[0].recovery;
add(202,'Securitization: tranches and subordination',{kind:'F',skills:['dcm.securitization'],
 obj:['Describe how a pool of loans is divided into tranches.','Allocate losses from the bottom of the structure.','Calculate the loss at which each tranche begins to lose.'],
 teach:[
  'Securitization bundles loans (mortgages, auto loans, credit card receivables) into a pool and sells claims on its cash flows in tranches. Each tranche has a different priority. Cash flows are paid from the top, senior first; losses are absorbed from the bottom, equity first.',
  'Take a pool of $1,000 million split into a senior tranche of $850 million (85%), a mezzanine tranche of $100 million (10%) and an equity tranche of $50 million (5%). The senior tranche has subordination of 15%: pool losses must exceed 15% before it loses anything. Mezzanine has 5% below it.',
  `Allocate pool losses. At 3% ($30 million), the equity tranche absorbs it all: it loses ${R(eqLoss3*100,0)}% of its $50 million, and the others lose nothing. At 8% ($80 million) the equity tranche is wiped out and mezzanine loses $30 million, ${R(mzLoss8*100,0)}% of its principal; senior loses ${R(srLoss8*100,0)}%.`,
  `At 18% ($180 million), equity and mezzanine are wiped out and the senior tranche loses $30 million, ${R(srLoss18*100,2)}% of its principal. Even in a severe loss scenario, the senior tranche takes a small loss: subordination turns a pool of risky loans into a very safe senior claim, at the price of concentrating risk in the thin lower tranches.`,
  'Investors price tranches by their attachment point (where losses begin to hit) and detachment point (where the tranche is exhausted). The mezzanine tranche attaches at 5% and detaches at 15%; senior attaches at 15%. Rating agencies set the size of each tranche so that the senior tranche achieves a high rating.',
  `Worked example: pool $100 in senior $90 and equity $10. A 4% loss ($4) hits equity only (40% of its principal); a 12% loss ($12) wipes out equity and takes $2 from senior (2.2%).`],
 kc:[
  ['In a securitization, losses are absorbed first by:','The equity tranche',['The senior tranche','The servicer','All equally'],'Bottom of the structure.'],
  ['Subordination is:','The share of the pool that must be lost before a tranche loses',['A tax','A fee','A rating'],'Protection for senior holders.'],
  ['The attachment point of a tranche is:','The pool loss at which it starts to lose',['Its coupon','Its maturity','Its price'],'Where it begins to take losses.'],
  ['The senior tranche is safe because:','Subordinated tranches absorb losses first',['Loans never default','It is small','It has no coupon'],'Credit enhancement.'],
  ['The thin lower tranches carry:','Concentrated risk',['No risk','Less risk','Tax'],'They take first losses.'],
  ['Rating agencies size tranches to:','Achieve target ratings',['Maximize tax','Minimize fees','Avoid investors'],'Based on loss scenarios.']],
 case:{title:'A receivables securitization (fictional)',scenario:'A $1,000 million pool is divided into senior $850m, mezzanine $100m and equity $50m. Apply pool losses of 3%, 8% and 18% from the bottom. Round to 2 decimals.',
  items:[['Senior subordination (%)',15,'Mezzanine and equity: ($100 + $50) ÷ $1,000.'],['Mezzanine attachment point (%)',5,'Equity tranche size.'],['Equity tranche loss at a 3% pool loss (%)',P(eqLoss3),'$30 ÷ $50.'],['Mezzanine tranche loss at an 8% pool loss (%)',P(mzLoss8),'$30 ÷ $100.'],['Senior tranche loss at an 8% pool loss (%)',P(srLoss8),'Absorbed below the senior.'],['Pool loss at which the senior tranche first loses (%)',15,'Equal to the subordination.'],['Senior tranche loss at an 18% pool loss (%)',P(srLoss18),'$30 ÷ $850.'],['Total loss at an 18% pool loss ($m)',180,'18% × $1,000.']],
  w:['In 100 words or fewer: explain to an investor why the senior tranche is much safer than the pool.',[['subordination',2,'Explains the loss absorption order.'],['numbers',2,'Uses the 15% subordination or the 18% case.'],['trade-off',2,'Notes the risk is concentrated below.']]]},
 x:{brief:'Build a tranche loss model in Excel. Put the pool size, the three tranche sizes and a pool loss percentage in blue inputs. Calculate the loss allocated to each tranche from the bottom with MIN and MAX, the loss percentage of each tranche, and the attachment points. Then set the pool loss to 12% and note the mezzanine loss percentage; restore 8%.',
   acc:`At an 8% pool loss the mezzanine tranche loses ${P(mzLoss8,0)}% and the senior tranche nothing.`,key:{sheet:'Model',cells:[{cell:'C9',label:'Mezzanine loss at the scenario (decimal)',expected:mzLoss8,tolerance:{abs:0.0005}},{cell:'C10',label:'Senior loss at the scenario (decimal)',expected:srLoss8,tolerance:{abs:0.0005}}]},scenario:{poolLoss:.12,expectedMezzLoss:1-loss(.12)[1].recovery}},
 exam:{title:'Tranche arithmetic',items:[
  ['Pool $100: senior $90, equity $10. 4% loss ($4). Equity loss (%)?',40,'$4 ÷ $10.'],
  ['12% loss ($12). Equity loss (%)?',100,'Wiped out.'],
  ['Loss reaching senior ($)?',2,'$12 − $10.'],
  ['Senior loss (%)?',2.22,'$2 ÷ $90.']],
  w:['In 75 words or fewer: what is credit enhancement in a securitization?',[['subordination',2,'Explains subordinated tranches protect the senior.'],['purpose',2,'Notes it raises the senior rating.']]]}});
}

// ---------- Day 203 (consulting) ----------
{ const liq=700, gc=1100; const claims=[{name:'sec',amount:500},{name:'uns',amount:400},{name:'sub',amount:300}]; const wl=f.waterfall(liq,claims), wg=f.waterfall(gc,claims); const offer=.75; const pBe=(1-offer)/(1-wl[1].recovery); const e40=(.4*wl[1].recovery+.6*wg[1].recovery)*100; const e60=(.6*wl[1].recovery+.4*wg[1].recovery)*100;
add(203,'Advising creditors in a restructuring',{kind:'C',skills:['con.restructuring'],
 obj:['Compare recoveries in liquidation and in a going concern.','Evaluate an exchange offer against expected recovery.','Find the probability of liquidation at which a creditor should accept.'],
 teach:[
  'A distressed company offers creditors a deal: exchange existing debt for new securities worth less than face. The advice depends on what each creditor class would get if it refuses and the company fails, compared with what it gets by accepting.',
  `Take a company with senior secured debt of $500 million, unsecured debt of $400 million and subordinated debt of $300 million. If it is liquidated, assets realize $${liq} million: secured creditors are repaid in full, the unsecured receive $${R(wl[1].paid,0)} million (${R(wl[1].recovery*100,0)}%), and the subordinated receive ${R(wl[2].recovery*100,0)}%.`,
  `As a going concern the business is worth $${gc} million. After the secured $500 million, $600 million remains: unsecured creditors are repaid in full (${R(wg[1].recovery*100,0)}%) and the subordinated receive $200 million, ${R(wg[2].recovery*100,0)}%. The gap between ${R(wl[1].recovery*100,0)}% and ${R(wg[1].recovery*100,0)}% for the unsecured is what is at stake.`,
  `The company offers unsecured creditors ${R(offer*100,0)}% of face in new senior notes. Should they accept? If they refuse and the company liquidates they get ${R(wl[1].recovery*100,0)}%; if it survives they get 100%. The breakeven probability of liquidation is p where p × 50 + (1 − p) × 100 = 75, p = ${R(pBe*100,0)}%.`,
  `Apply a view of the risk: at a 40% chance of liquidation the expected recovery is ${R(e40,0)}%, above the offer, so refuse; at 60% it is ${R(e60,0)}%, below it, so accept. Timing and costs of a process lower recoveries further, and holdouts can benefit if others accept. Advise with the numbers and make the assumption about probability explicit.`,
  `Worked example: liquidation recovery 30%, going-concern recovery 90%, offer 70%. Breakeven probability = (90 − 70) ÷ (90 − 30) = 33%: accept if you believe liquidation is more than a one-in-three risk.`],
 kc:[
  ['In liquidation, junior creditors usually receive:','Little or nothing',['Everything','Equity','Interest'],'Priority order.'],
  ['A going-concern value is generally:','Higher than liquidation value',['Lower','Zero','Equal'],'The business is worth more as a whole.'],
  ['Breakeven probability makes:','Expected recovery equal to the offer',['Offer zero','Recovery zero','Tax zero'],'Indifference point.'],
  ['If the chance of liquidation exceeds breakeven, a creditor should:','Accept the offer',['Refuse','Wait forever','Sue'],'Offer beats expected recovery.'],
  ['Holdouts are creditors who:','Refuse and hope others accept',['Accept first','Pay fees','Sell equity'],'May gain from others\' concessions.'],
  ['Costs of a bankruptcy process:','Reduce recoveries',['Raise recoveries','Are zero','Are tax-free'],'Delay and fees.']],
 case:{title:'The Dunmore Retail exchange offer (fictional)',scenario:'Claims: senior secured $500m, unsecured $400m, subordinated $300m. Liquidation value $700m; going-concern value $1,100m. The unsecured creditors are offered 75% of face in new notes. Round to 2 decimals.',
  items:[['Unsecured recovery in liquidation (%)',P(wl[1].recovery),'$200 ÷ $400.'],['Subordinated recovery in liquidation (%)',P(wl[2].recovery),'Nothing remains.'],['Unsecured recovery as a going concern (%)',P(wg[1].recovery),'$600 covers $400 in full.'],['Subordinated recovery as a going concern (%)',P(wg[2].recovery),'$200 ÷ $300.'],['Value of the exchange offer to the unsecured (% of face)',offer*100,'Offer terms.'],['Breakeven probability of liquidation (%)',P(pBe),'($100 − $75) ÷ ($100 − $50).'],['Expected unsecured recovery at a 40% chance of liquidation (%)',R(e40),'0.4 × 50 + 0.6 × 100.'],['Expected unsecured recovery at a 60% chance of liquidation (%)',R(e60),'0.6 × 50 + 0.4 × 100.']],
  w:['In 100 words or fewer: advise the unsecured creditors whether to accept the 75% offer.',[['analysis',2,'Compares the offer with expected recovery.'],['breakeven',2,'Uses the breakeven probability.'],['recommendation',2,'Gives a stance conditional on the liquidation probability.']]]},
 x:{brief:'Build a restructuring model in Excel. Put the three claims, liquidation and going-concern values, the offer and the liquidation probability in blue inputs. Calculate recoveries in each scenario with the waterfall, the breakeven probability, the expected recovery and a cell that says accept or refuse. Then change the liquidation probability to 60% and note the recommendation; restore 40%.',
   acc:`The breakeven liquidation probability is ${P(pBe,0)}%; at 40% the unsecured should refuse the offer.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Breakeven probability (decimal)',expected:pBe,tolerance:{abs:0.0005}},{cell:'B16',label:'Expected recovery at the scenario probability (decimal)',expected:e40/100,tolerance:{abs:0.0005}}]},scenario:{probability:.60,expectedRecovery:e60/100}},
 exam:{title:'Restructuring arithmetic',items:[
  ['Liquidation recovery 30%, going concern 90%, offer 70%. Breakeven probability (%)?',33.33,'($90 − $70) ÷ ($90 − $30).'],
  ['At a 50% chance, expected recovery (%)?',60,'0.5 × 30 + 0.5 × 90.'],
  ['Accept at 50%? (1 = yes, 0 = no)',0,'60% < 70%.'],
  ['Accept at 20%? (1 = yes, 0 = no)',0,'Expected 78% > 70%.']],
  w:['In 75 words or fewer: why can creditors rationally accept less than face value?',[['alternative',2,'Explains the alternative may be lower.'],['probability',2,'Notes expected recovery governs the choice.']]]}});
}

// ---------- Day 204 (consulting) ----------
{ const tsy=.04, spr=.045, pd=.04, lgd=.60; const y=tsy+spr; const el=pd*lgd; const prem=spr-el; const er=y-el; const be=spr/lgd; const cum=1-Math.pow(1-pd,5); const pd8=.08; const er8=y-pd8*lgd; const recBe=1-spr/pd8;
add(204,'Pricing high-yield debt: spread versus expected loss',{kind:'C',skills:['con.high_yield'],
 obj:['Separate expected loss from the risk premium in a high-yield spread.','Find the break-even default rate.','Advise an investor on the margin of safety.'],
 teach:[
  'High-yield bonds pay a large spread over government bonds, but part of that spread simply compensates for defaults. An investor should know how much is left after expected loss.',
  `Take a bond with a government yield of 4.0% and a spread of 4.5%: a yield of ${R(y*100,1)}%. Historical default rates for this rating average 4% a year, and recoveries are 40%, so loss given default is 60%. Expected loss is 4% × 60% = ${R(el*100,1)}% a year. The risk premium left after expected loss is ${R(prem*100,1)}%, and the expected return is ${R(y*100,1)}% − ${R(el*100,1)}% = ${R(er*100,1)}%, ${R((er-tsy)*100,1)} points above government bonds.`,
  `The break-even default rate is the annual rate at which expected loss equals the spread: 4.5% ÷ 60% = ${R(be*100,1)}%. Default rates that high have occurred only in severe recessions, so the margin of safety is large, but the loss is not smooth: a bad year can hit many bonds at once.`,
  `Stress it. If the default rate doubles to 8%, expected loss is ${R(pd8*lgd*100,1)}% and expected return ${R(er8*100,1)}%, below the government yield of 4.0%. Alternatively, with an 8% default rate, recovery would need to be ${R(recBe*100,2)}% for the expected loss to equal the spread.`,
  `Five-year cumulative default at 4% a year is ${R(cum*100,2)}%. Advice to an investor: the spread is adequate in normal conditions, but diversification across many issuers matters because the payoff is asymmetric: gains are capped at the coupon while defaults take a large share of principal.`,
  `Worked example: spread 3.0%, default rate 2%, LGD 50%. Expected loss 1.0%; premium 2.0%; break-even default rate 6.0%.`],
 kc:[
  ['A high-yield spread compensates for:','Expected loss and a risk premium',['Tax only','Inflation only','Liquidity only'],'Two parts.'],
  ['Expected loss per year equals:','Default rate × loss given default',['Default rate ÷ LGD','Spread × LGD','Recovery'],'Annual loss rate.'],
  ['Break-even default rate equals:','Spread ÷ LGD',['Spread × LGD','LGD ÷ spread','Yield'],'Where premium is zero.'],
  ['Diversification matters because:','Defaults cluster and payoffs are asymmetric',['Defaults are rare','Spreads are zero','Tax falls'],'One bad year can hurt.'],
  ['Higher recoveries:','Reduce expected loss',['Raise it','Have no effect','Raise PD'],'Lower LGD.'],
  ['Expected return is:','Yield minus expected loss',['Yield plus loss','Spread only','LGD'],'Net of defaults.']],
 case:{title:'A high-yield bond for Halden Group (fictional)',scenario:'Government yield 4.0%; high-yield spread 4.5%; annual default rate 4%; recovery 40% (LGD 60%). Stress case: default rate 8%. Round to 2 decimals (percentages as shown).',
  items:[['Bond yield (%)',P(y),'4.0% + 4.5%.'],['Annual expected loss (%)',P(el),'4% × 60%.'],['Risk premium after expected loss (%)',P(prem),'4.5% − 2.4%.'],['Expected return (%)',P(er),'8.5% − 2.4%.'],['Break-even default rate (%)',P(be),'4.5% ÷ 60%.'],['Five-year cumulative default probability (%)',P(cum),'1 − 0.96⁵.'],['Expected return if the default rate is 8% (%)',P(er8),'8.5% − 4.8%.'],['Recovery rate at which expected loss equals the spread at an 8% default rate (%)',P(recBe),'1 − 4.5% ÷ 8%.']],
  w:['In 100 words or fewer: advise an investor whether the 4.5% spread offers enough margin of safety.',[['expected loss',2,'Separates expected loss from premium.'],['stress',2,'Uses the 8% stress case.'],['recommendation',2,'Gives a view and mentions diversification.']]]},
 x:{brief:'Build a high-yield pricing sheet in Excel. Put the government yield, spread, default rate and recovery in blue inputs. Calculate yield, expected loss, risk premium, expected return, break-even default rate, five-year cumulative default and a stress case. Then change the recovery to 30% and note the expected return; restore 40%.',
   acc:`Expected loss is ${P(el)}% a year; the break-even default rate is ${P(be)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Expected return (decimal)',expected:er,tolerance:{abs:0.0002}},{cell:'B12',label:'Break-even default rate (decimal)',expected:be,tolerance:{abs:0.0002}}]},scenario:{recovery:.30,expectedReturn:y-pd*.70}},
 exam:{title:'High-yield arithmetic',items:[
  ['Spread 3.0%, PD 2%, LGD 50%. Expected loss (%)?',1,'2% × 50%.'],
  ['Risk premium (%)?',2,'3.0% − 1.0%.'],
  ['Break-even default rate (%)?',6,'3.0% ÷ 50%.'],
  ['Expected loss at PD 4% (%)?',2,'4% × 50%.']],
  w:['In 75 words or fewer: why can a high-yield bond lose to government bonds despite a higher yield?',[['defaults',2,'Explains defaults can exceed the spread.'],['recovery',2,'Notes low recoveries make it worse.']]]}});
}

// ---------- Day 205 (communication) ----------
{ const eb=300, debt=1200, cov=4.5, int=60; const eb2=eb*.85; const lev2=debt/eb2; const excess=lev2-cov; const rep=debt-cov*eb2; const c2=eb2/int; const cush=1-debt/(cov*eb); const ebBr=debt/cov; const cBr=ebBr/int;
add(205,'Answering lenders\' questions',{kind:'M',skills:['com.lender_qa'],
 obj:['Answer a "what if EBITDA falls" question with numbers and a response.','Say what the covenant position would be and how it would be cured.','Keep answers short, factual and honest.'],
 teach:[
  'Lenders will test the plan with questions. A good answer is short, factual and ends with what the company would do. A bad answer is defensive or vague. Practice answering with numbers.',
  `Take the question: "What happens to leverage if EBITDA falls 15%?" Start with the result: "EBITDA would fall from $${eb} million to $${R(eb2,0)} million and leverage would rise from ${R(debt/eb,1)}× to ${R(lev2,2)}×, ${R(excess,2)} turns above the ${cov}× covenant." Do not hedge the number.`,
  `Then explain the headroom: "We have a cushion of ${R(cush*100,1)}%: the covenant breaches when EBITDA falls to $${R(ebBr,1)} million." Coverage in the downside is ${R(c2,2)}×, still comfortable. The point of the answer is that the leverage covenant, not coverage, is the pressure point.`,
  `Then the remedy: "To cure the breach on that EBITDA we would repay or equity-cure about $${R(rep,1)} million, which we can fund from cash and from not paying the dividend." Name the specific levers and their size. A lender wants to see that management has already thought through the response.`,
  'Avoid speculation and blame. If you do not know, say so and promise a date for the answer. Do not contradict earlier materials; check the numbers against the model before the meeting. Keep answers under a minute and invite follow-up.',
  `Worked example: Q: "What if sales fall 10%?" A: "EBITDA falls from $100 to $85; leverage rises from 3.5× to 4.1×, below the 4.5× covenant; we would cut capex by $10 million to protect liquidity."`],
 kc:[
  ['A good answer starts with:','The result, with a number',['A story','An apology','A question'],'Lead with the answer.'],
  ['Then the answer should explain:','The headroom or cushion',['The history','Tax','Fees'],'Context.'],
  ['The remedy should be:','Specific and sized',['Vague','Absent','Optimistic'],'Shows readiness.'],
  ['If you do not know, you should:','Say so and promise a date',['Guess','Evade','Blame'],'Credibility.'],
  ['Answers should be:','Short and factual',['Long','Defensive','Speculative'],'Under a minute.'],
  ['Before a meeting you should:','Check numbers against the model',['Skip checks','Change inputs','Memorize adjectives'],'Consistency.']],
 case:{title:'Answering a lender on the EBITDA downside (fictional)',scenario:'EBITDA $300 million; debt $1,200 million; interest $60 million; leverage covenant 4.5×. A lender asks what happens if EBITDA falls 15%. Round to 2 decimals ($ million unless stated).',
  items:[['EBITDA after a 15% fall ($m)',eb2,'$300 × 0.85.'],['Leverage after the fall (x)',R(lev2),'$1,200 ÷ $255.'],['Turns above the covenant (x)',R(excess),'4.71 − 4.50.'],['Debt reduction needed to meet the covenant ($m)',R(rep,1),'$1,200 − 4.5 × $255.'],['Interest cover after the fall (x)',R(c2),'$255 ÷ $60.'],['EBITDA cushion at the start (%)',P(cush),'1 − $1,200 ÷ (4.5 × $300).'],['EBITDA at which the covenant is breached ($m)',R(ebBr,2),'$1,200 ÷ 4.5.'],['Interest cover at the breach point (x)',R(cBr),'$266.67 ÷ $60.']],
  w:['Write the answer (75 words or fewer) you would give the lender: the result, the headroom, and the remedy.',[['result',2,'States the leverage figure.'],['headroom',2,'Quotes the cushion or breach point.'],['remedy',2,'Names a sized remedy.']]]},
 x:{brief:'Build a downside Q&A sheet in Excel. Put EBITDA, debt, interest, the covenant and the EBITDA fall percentage in blue inputs. Calculate downside EBITDA, leverage, turns over the covenant, the debt reduction needed, coverage, the cushion and the breach point. Then change the fall to 10% and note whether the covenant is breached; restore 15%.',
   acc:`After a 15% fall, leverage is ${R(lev2)}x and ${R(rep,1)} ($m) of debt reduction restores compliance.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Leverage after the fall',expected:lev2,tolerance:{abs:0.01}},{cell:'B14',label:'Debt reduction needed',expected:rep,tolerance:{abs:0.1}}]},scenario:{fall:.10,expectedLeverage:debt/(eb*.9)}},
 exam:{title:'Downside arithmetic',items:[
  ['EBITDA $100 falls 15%. New EBITDA ($)?',85,'$100 × 0.85.'],
  ['Debt $350. Leverage (x)?',4.12,'$350 ÷ $85.'],
  ['Covenant 4.5×: breached (1 = yes, 0 = no)?',0,'4.12 < 4.5.'],
  ['EBITDA at which 4.5× is breached ($)?',77.78,'$350 ÷ 4.5.']],
  w:['In 75 words or fewer: why should an answer to a lender end with a remedy?',[['readiness',2,'Shows management has a plan.'],['confidence',2,'Builds lender confidence.']]]}});
}

// ---------- Day 206 (consulting) ----------
{ const eb=300, exist=900, req=300, ratePct=.065, exRate=.06, collat=1500, secured=1200; const debt=exist+req; const lev=debt/eb; const int=exist*exRate+req*ratePct; const cov=eb/int; const ds=int+40+req*.05; const dscr=250/ds; const colCov=collat/debt; const cush=1-debt/(4.25*eb); const pass=[lev<=4.25,cov>=3.5,dscr>=1.5].filter(Boolean).length;
add(206,'Credit memo recommendation: approve, decline or approve with conditions',{kind:'C',skills:['con.credit_memo'],
 obj:['Test a loan request against leverage, coverage, DSCR and collateral criteria.','Quantify the cushion on the tightest test.','Recommend approval with conditions and justify them.'],
 teach:[
  'A credit memo ends with a recommendation: approve, decline, or approve with conditions. The recommendation follows from tests against stated criteria. The conditions are what turn a marginal credit into an acceptable one.',
  `The request: an additional $${req} million term loan at 6.5% to a company with EBITDA of $${eb} million and $${exist} million of existing debt at 6%. Pro forma debt is $${debt} million, ${R(lev,1)}× EBITDA. Interest is $${R(exist*exRate,0)} million plus $${R(req*ratePct,1)} million, $${R(int,1)} million; EBITDA coverage is ${R(cov,2)}×.`,
  `Debt service includes interest, existing scheduled principal of $40 million and 5% amortization on the new loan ($15 million): $${R(ds,1)} million. With CFADS of $250 million, DSCR is ${R(dscr,2)}×. Collateral of $${collat} million covers pro forma debt ${R(colCov,2)}×.`,
  `Test against the bank\'s criteria: leverage at most 4.25× (passes at ${R(lev,2)}×), coverage at least 3.5× (passes at ${R(cov,2)}×) and DSCR at least 1.5× (passes at ${R(dscr,2)}×). All ${pass} of 3 tests are met. The tightest is leverage, with a cushion of ${R(cush*100,1)}% on EBITDA.`,
  'Because the leverage cushion is thin, recommend approval with conditions: a maintenance covenant of 4.25× set with agreed definitions; quarterly reporting; a requirement to apply 50% of excess cash flow to repay the loan; and a restriction on dividends if leverage exceeds 4.0×. State the conditions in the recommendation and explain what each protects against.',
  `Worked example: loan $100 on EBITDA $50; debt $150 (3.0×); coverage 5.0×; DSCR 1.8×. Criteria: leverage ≤ 3.5×, coverage ≥ 4.0×, DSCR ≥ 1.5×. All pass; recommend approval with quarterly covenant reporting.`],
 kc:[
  ['A credit recommendation follows from:','Tests against stated criteria',['Opinion','Mood','Pricing'],'Make it systematic.'],
  ['Conditions are used to:','Make a marginal credit acceptable',['Reject loans','Raise fees','Reduce reporting'],'Mitigate weaknesses.'],
  ['The tightest test is the one with:','The smallest cushion',['The largest cushion','No cushion needed','The most words'],'Closest to failing.'],
  ['A cash sweep requires the borrower to:','Apply excess cash flow to repay debt',['Pay dividends','Borrow more','Issue shares'],'Deleveraging mechanism.'],
  ['Collateral coverage equals:','Collateral value ÷ debt',['Debt ÷ collateral','EBITDA ÷ debt','Debt ÷ equity'],'Protection if default.'],
  ['A good recommendation explains:','What each condition protects against',['Nothing','Only the fee','Only the name'],'Rationale.']],
 case:{title:'Credit memo for the Marlow acquisition loan (fictional)',scenario:'Marlow requests a $300 million term loan at 6.5% (5% annual amortization). Existing debt is $900 million at 6% with scheduled principal of $40 million a year. EBITDA is $300 million; CFADS $250 million; collateral $1,500 million. Criteria: leverage ≤ 4.25×, coverage ≥ 3.5×, DSCR ≥ 1.5×. Round to 2 decimals ($ million unless stated).',
  items:[['Pro forma debt ($m)',debt,'$900 + $300.'],['Pro forma leverage (x)',R(lev),'$1,200 ÷ $300.'],['Pro forma interest ($m)',R(int,1),'$54 + $19.5.'],['EBITDA coverage (x)',R(cov),'$300 ÷ $73.5.'],['Total debt service ($m)',R(ds,1),'$73.5 + $40 + $15.'],['DSCR (x)',R(dscr),'$250 ÷ $128.5.'],['Collateral coverage (x)',R(colCov),'$1,500 ÷ $1,200.'],['EBITDA cushion on the leverage criterion (%)',P(cush),'1 − $1,200 ÷ (4.25 × $300).']],
  w:['In 100 words or fewer: write the recommendation for the credit committee, with the decision, the conditions and why.',[['decision',2,'States approval with conditions.'],['conditions',2,'Names at least two conditions.'],['rationale',2,'Links conditions to the thin leverage cushion.']]]},
 x:{brief:'Build a credit memo tests sheet in Excel. Put the existing and new debt and rates, scheduled principal, amortization, EBITDA, CFADS, collateral and the three criteria in blue inputs. Calculate leverage, interest, coverage, debt service, DSCR, collateral coverage, the cushion and a pass or fail for each test. Then lower EBITDA to $280 million and note which tests fail; restore $300 million.',
   acc:`Leverage ${R(lev)}x, coverage ${R(cov)}x and DSCR ${R(dscr)}x all pass; the leverage cushion is ${P(cush)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'DSCR',expected:dscr,tolerance:{abs:0.01}},{cell:'B14',label:'Leverage cushion (decimal)',expected:cush,tolerance:{abs:0.0005}}]},scenario:{ebitda:280,expectedLeverage:debt/280}},
 exam:{title:'Credit memo arithmetic',items:[
  ['Loan $100, EBITDA $50, debt $150. Leverage (x)?',3,'$150 ÷ $50.'],
  ['Interest $30. Coverage (x)?',1.67,'$50 ÷ $30.'],
  ['Debt service $40, CFADS $72. DSCR (x)?',1.8,'$72 ÷ $40.'],
  ['Criteria: leverage ≤ 3.5×, coverage ≥ 1.5×, DSCR ≥ 1.5×. With leverage 3.0×, coverage 1.67× and DSCR 1.8×, tests passed (count)?',3,'Each of the three figures meets its criterion.']],
  w:['In 75 words or fewer: why attach conditions rather than decline a marginal credit?',[['mitigation',2,'Explains conditions reduce risk.'],['relationship',2,'Notes the borrower can still be served.']]]}});
}

// ---------- Day 207 project: Harlow Industrial credit review ----------
export function creditCo(o={}){
  const eb=o.ebitda??300, capex=120, cfads=250, shock=o.shock??.02, ev=o.ev??1000, levCap=4.75, covMin=3.0, need=200, sched=50;
  const stack=[{name:'Senior secured loan',amount:700,rate:.06},{name:'Senior unsecured notes',amount:400,rate:.07},{name:'Subordinated notes',amount:200,rate:.09}];
  const debt=stack.reduce((a,x)=>a+x.amount,0); const interest=stack.reduce((a,x)=>a+x.amount*x.rate,0);
  const lev=debt/eb, secLev=700/eb, cov=eb/interest, ecov=(eb-capex)/interest, dscr=cfads/(interest+sched);
  const wf=f.waterfall(ev,stack.map(x=>({name:x.name,amount:x.amount})));
  const capacity=levCap*eb, extra=capacity-debt, shortfall=need-extra;
  const floating=700, stressInt=interest+floating*shock, stressCov=eb/stressInt, maxInt=eb/covMin; const allowed=maxInt-interest; const maxUnh=Math.max(0,Math.min(floating,allowed/shock)); const hedge=floating-maxUnh;
  return {debt,lev,secLev,interest,cov,ecov,dscr,wf,capacity,extra,shortfall,stressInt,stressCov,maxInt,hedge,hedgeRatio:hedge/floating,cushion:1-debt/(levCap*eb)};
}
{ const c=creditCo(); const lowEv=creditCo({ev:1000}); const hiS=creditCo({shock:.03});
add(207,'Module 7 project: credit review of Harlow Industrial',{kind:'F',skills:['dcm.project'],
 obj:['Build a credit review from the capital stack through coverage, recoveries and capacity.','Size the borrowing shortfall and the interest rate hedge.','Write a recommendation with conditions.'],
 teach:[
  'This project brings Module 7 together. Harlow Industrial (EBITDA $300 million, capex $120 million, cash flow available for debt service $250 million) has three layers of debt: $700 million senior secured at 6% (floating), $400 million senior unsecured at 7% and $200 million subordinated at 9%. It wants to borrow another $200 million for an acquisition.',
  `Start with leverage and coverage. Total debt is $${R(c.debt,0)} million, ${R(c.lev,2)}× EBITDA; senior secured leverage is ${R(c.secLev,2)}×. Interest is $${R(c.interest,0)} million, so EBITDA covers interest ${R(c.cov,2)}× and EBITDA less capex covers it ${R(c.ecov,2)}×. With $50 million of scheduled principal, DSCR is ${R(c.dscr,2)}×.`,
  `Next, recoveries. If enterprise value fell to $1,000 million, the secured loan would be repaid in full, the unsecured notes would recover $${R(c.wf[1].paid,0)} million (${R(c.wf[1].recovery*100,0)}%), and the subordinated notes nothing. The unsecured lenders are the ones most exposed to a decline in value.`,
  `Then capacity. A leverage covenant of 4.75× allows debt of $${R(c.capacity,0)} million, so additional capacity is $${R(c.extra,0)} million, short of the $200 million needed by $${R(c.shortfall,0)} million: the balance must come from equity or a smaller deal.`,
  `Then rate risk. The $700 million of floating debt exposes coverage to a rise in SOFR. A two-point rise adds $14 million of interest ($${R(c.stressInt,0)} million in total), cutting coverage to ${R(c.stressCov,2)}× against a covenant of 3.0×. The covenant allows maximum interest of $${R(c.maxInt,0)} million, so at least $${R(c.hedge,0)} million of the floating debt (${R(c.hedgeRatio*100,0)}%) should be hedged.`,
  `Worked example of the recommendation: "Approve $125 million of new debt with a 4.75× leverage covenant, quarterly reporting, a 3.0× coverage covenant and a hedge of at least 14% of floating debt; the remaining $75 million should be funded with equity."`],
 kc:[
  ['Which lender is most exposed if enterprise value falls to $1,000m?','The unsecured noteholders',['The secured lender','Nobody','The equity holders only'],'They sit below the secured loan but above the subordinated notes.'],
  ['Debt capacity under a leverage cap equals:','Cap × EBITDA',['EBITDA ÷ cap','Debt × cap','Interest × cap'],'Maximum debt.'],
  ['A hedge ratio is set so that:','Stressed coverage stays above the covenant',['Debt falls','Rates fall','Tax is zero'],'Protect compliance.'],
  ['DSCR includes:','Interest and scheduled principal',['Interest only','Tax','Dividends'],'Cash obligations.'],
  ['A capacity shortfall is filled by:','Equity or a smaller deal',['Ignoring it','More debt without limit','Dividends'],'Other funding.'],
  ['A recommendation should include:','Decision, conditions and rationale',['Only a number','Only a ratio','Nothing'],'Actionable.']],
 case:{title:'Credit review of Harlow Industrial (fictional)',scenario:'EBITDA $300m; capex $120m; CFADS $250m; scheduled principal $50m. Debt: $700m senior secured (6%, floating), $400m unsecured (7%), $200m subordinated (9%). Leverage covenant 4.75×; coverage covenant 3.0×. New borrowing need $200m. Stress: SOFR +2 points. Waterfall at an enterprise value of $1,000m. Round to 2 decimals ($ million unless stated).',
  items:[['Total debt ÷ EBITDA (x)',R(c.lev),'$1,300 ÷ $300.'],['Annual interest ($m)',R(c.interest),'$42 + $28 + $18.'],['EBITDA ÷ interest (x)',R(c.cov),'$300 ÷ $88.'],['DSCR (x)',R(c.dscr),'$250 ÷ ($88 + $50).'],['Unsecured recovery at an EV of $1,000m (%)',P(c.wf[1].recovery),'$300 ÷ $400.'],['Maximum debt under the leverage cap ($m)',R(c.capacity),'4.75 × $300.'],['Shortfall against the $200m need ($m)',R(c.shortfall),'$200 − ($1,425 − $1,300).'],['Interest cover after a two-point SOFR rise (x)',R(c.stressCov),'$300 ÷ $102.'],['Minimum floating debt to hedge ($m)',R(c.hedge),'$700 − ($12 ÷ 2%).'],['Hedge ratio (%)',P(c.hedgeRatio),'$100 ÷ $700.']],
  w:['In 100 words or fewer: write the credit recommendation for the committee: the decision, conditions and the main risk.',[['decision',2,'States a decision and an amount consistent with capacity.'],['conditions',2,'Names covenants and a hedge.'],['risk',2,'Names rate or recovery risk.']]]},
 x:{brief:'Build the Harlow credit review in Excel. Put EBITDA, capex, CFADS, scheduled principal, the three debt layers with rates, the covenants, the need and the SOFR shock in blue inputs. Calculate leverage, interest, coverage, DSCR, the waterfall at an EV input, capacity, shortfall, stressed coverage and the minimum hedge. Then change the SOFR shock to 3 points and note the hedge ratio; restore 2.',
   acc:`Leverage is ${R(c.lev,2)}x; capacity leaves a shortfall of ${R(c.shortfall,0)} ($m); hedge at least ${R(c.hedgeRatio*100,0)}% of floating debt.`,key:{sheet:'Model',cells:[{cell:'B30',label:'DSCR',expected:c.dscr,tolerance:{abs:0.01}},{cell:'B34',label:'Hedge ratio (decimal)',expected:c.hedgeRatio,tolerance:{abs:0.001}}]},scenario:{shock:.03,expectedHedgeRatio:hiS.hedgeRatio}},
 exam:{title:'Project arithmetic',items:[
  ['Debt $1,300, EBITDA $300. Leverage (x)?',4.33,'$1,300 ÷ $300.'],
  ['Cap 4.75×. Maximum debt ($)?',1425,'4.75 × $300.'],
  ['Capacity above existing debt ($)?',125,'$1,425 − $1,300.'],
  ['Need $200: shortfall ($)?',75,'$200 − $125.']],
  w:['In 75 words or fewer: why recommend a smaller loan and equity rather than the full request?',[['capacity',2,'Explains capacity is limited.'],['risk',2,'Notes protecting covenants.']]]}});
}
