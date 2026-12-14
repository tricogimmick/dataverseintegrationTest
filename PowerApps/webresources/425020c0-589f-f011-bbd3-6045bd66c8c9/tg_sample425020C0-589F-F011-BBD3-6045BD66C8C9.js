
function onChangePricePattern(executionContext) {
    console.log("onChangePricePattern");
    try {
        const formContext = executionContext.getFormContext();

        
        let pricePattern = Number(formContext.getAttribute("tg_price_pattern").getValue());
        console.log(`pricePattern:${pricePattern}`);

        const unitPrice = Number(formContext.getAttribute("tg_unit_price").getValue()); 
        console.log(`unitPrice:${unitPrice}`);
        
//
        let salesPrice = null;
        if (pricePattern === 0) {
            // 定価
            salesPrice = unitPrice;
        } else if (pricePattern === 1) {
            // 5%引き
            salesPrice = unitPrice - (unitPrice * 0.05);
        } else if (pricePattern === 2) {
            // 10%引き
            salesPrice = unitPrice - (unitPrice * 0.1);
        } else if (pricePattern === 3) {
            // 最低販売価格
            salesPrice = unitPrice - (unitPrice * 0.2);
        } else {
            // 以外
        }

        formContext.getAttribute("tg_sales_price").setValue(salesPrice);


        return true;
    } catch (e) {
        console.log(e);
        Xrm.Navigation.openErrorDialog({ message: e.message });
        return false;
    }
}