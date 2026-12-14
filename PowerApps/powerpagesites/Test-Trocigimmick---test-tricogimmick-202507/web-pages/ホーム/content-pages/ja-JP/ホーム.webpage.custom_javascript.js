 (function(webapi, $) {
        function safeAjax(ajaxOptions) {
            var dfd = $.Deferred();
            shell.getTokenDeferred().done(function(token) {
                ajaxOptions.headers = ajaxOptions.headers || {};
                ajaxOptions.headers["__RequestVerificationToken"] = token;
                $.ajax(ajaxOptions)
                    .done((data, ts, jq) => validateLoginSession(data, ts, jq, dfd.resolve))
                    .fail(dfd.reject);
            }).fail(() => dfd.rejectWith(this, arguments));
            return dfd.promise();
        }
        webapi.safeAjax = safeAjax;
    })(window.webapi = window.webapi || {}, jQuery);

    document.getElementById("test-button").addEventListener("click", (e) => {
        console.log("Click");
        const opt = {
            type: 'GET',
            url: `/_api/serverlogics/TestServerLogic`,
            contentType: 'application/json',
            data: "",
            success: (response) => { console.log(JSON.parse(response.data));  }
        }
        webapi.safeAjax(opt);
    })