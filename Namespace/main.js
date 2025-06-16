Do you explain this code flow ?
    function nxAjaxUxRequest(obj, virtualPostArray = {}) {
        var NXAJAX = (typeof NXAJAX == 'undefined') ? {} : NXAJAX;
        NXAJAX.OBJ = obj;
        NXAJAX.debug_mode = (typeof js_debug_mode != 'undefined') ? js_debug_mode : 1;
        NXAJAX.preRun = function () {
            NXAJAX.data = {};
            NXAJAX.post = virtualPostArray;
            NXAJAX.payload = {};
            NXAJAX.payload['more_results'] = 0;
            NXAJAX.payload['next_url'] = '';
        }();
        NXAJAX.onStart = function () {
            if (typeof NXAJAX.OBJ.attr("data-onstart-hide") != 'undefined' && NXAJAX.OBJ.attr("data-onstart-hide") != '') {
                var dom_element = NXAJAX.OBJ.attr("data-onstart-hide");
                $(dom_element).hide();
            }
            if (typeof NXAJAX.OBJ.attr("data-onstart-show") != 'undefined' && NXAJAX.OBJ.attr("data-onstart-show") != '') {
                var dom_element = NXAJAX.OBJ.attr("data-onstart-show");
                $(dom_element).show();
            }
        }();
        NXAJAX.eventData = function (obj) {
            NXAJAX.log("[ajax] eventData() - setting all data attributes from event - [payload]:", obj,);
            NXAJAX.obj = obj;
            NXAJAX.data.url = obj.attr("data-url");
            if (typeof obj.attr("data-ajax-type") != 'undefined' && obj.attr("data-ajax-type") != '') {
                NXAJAX.data.ajax_type = obj.attr("data-ajax-type");
            } else {
                NXAJAX.data.ajax_type = 'GET';
            }
            if (typeof obj.attr("data-loading-target") != 'undefined' && obj.attr("data-loading-target") != '') {
                NXAJAX.data.loading_target = obj.attr("data-loading-target");
            } else {
                NXAJAX.data.loading_target = 'foo';
            }
            if (typeof obj.attr("data-button-loading-annimation") != 'undefined' && obj.attr("data-button-loading-annimation") == 'yes') {
                NXAJAX.data.button_loading_animation = 'yes';
            } else {
                NXAJAX.data.button_loading_animation = 'no';
            }
            if (typeof obj.attr("data-button-disable-on-click") != 'undefined' && obj.attr("data-button-disable-on-click") == 'yes') {
                NXAJAX.data.button_disable_on_click = 'yes';
            } else {
                NXAJAX.data.button_disable_on_click = 'no';
            }
            if (typeof obj.attr("data-loading-class") != 'undefined' && obj.attr("data-loading-class") != '') {
                NXAJAX.data.loading_class = obj.attr("data-loading-class");
            } else {
                NXAJAX.data.loading_class = 'loading';
            }
            if (typeof obj.attr("data-loading-overlay-target") != 'undefined' && obj.attr("data-loading-overlay-target") != '') {
                NXAJAX.data.overlay_target = obj.attr("data-loading-overlay-target");
            } else {
                NXAJAX.data.overlay_target = 'foo';
            }
            if (typeof obj.attr("data-loading-overlay-classname") != 'undefined' && obj.attr("data-loading-overlay-classname") != '') {
                NXAJAX.data.overlay_classname = obj.attr("data-loading-overlay-classname");
            } else {
                NXAJAX.data.overlay_classname = '';
            }
            if (typeof obj.attr("data-progress-bar") != 'undefined' && obj.attr("data-progress-bar") == 'hidden') {
                NXAJAX.data.progress_bar = 'hidden';
            } else {
                NXAJAX.data.progress_bar = 'show';
            }
            if (typeof obj.attr("data-notifications") != 'undefined' && obj.attr("data-notifications") == 'disabled') {
                NXAJAX.data.show_notification = false;
            } else {
                NXAJAX.data.show_notification = true;
            }
            NXAJAX.data.infinite_scroll_marker = obj.attr("data-infinite-scroll-marker");
            if (typeof obj.attr("data-postrun-functions") != 'undefined') {
                NXAJAX.data.postrun_functions = obj.attr("data-postrun-functions").split(",");
            } else {
                NXAJAX.data.postrun_functions = [];
            }
            NXAJAX.data.skip_checkboxes_reset = obj.attr("data-skip-checkboxes-reset");
            NXAJAX.log("[ajax] eventData() - current NXAJAX.data array content - [payload]:", NXAJAX.data);
            if (obj.attr("data-reset-loading-target")) {
                var target = obj.attr("data-loading-target");
                if (target != '' && target != null) {
                    $("#" + target).html("");
                }
            }
            return;
        };
        NXAJAX.processPostData = function (obj) {
            NXAJAX.log('[ajax] processPostData() - adding form post data, if available - [payload]:', obj);
            if (obj.attr('type') == 'submit' || obj.attr('data-type') == 'search' || obj.attr('data-type') == 'form' || obj.attr('data-type') == 'PUT' || obj.attr('data-ajax-type') == 'post') {
                if (typeof obj.attr('data-form-id') != 'undefined' && obj.attr('data-form-id') != '') {
                    var form = $("#" + obj.attr('data-form-id'));
                } else {
                    var form = obj.parents('form:first');
                }
                form.find("input, textarea, select").each(function () {
                    var field_name = $(this).attr('name');
                    if ($(this).attr('data-type') == 'ckeditor') {
                        var field_id = $(this).attr('id');
                        var field_value = CKEDITOR.instances[field_id].getData();
                    } else {
                        var field_value = $(this).val();
                        if ($(this).is(':checkbox')) {
                            if ($(this).prop('checked')) {
                                var field_value = 'on';
                            } else {
                                var field_value = '';
                            }
                        }
                    }
                    if (field_name != undefined) {
                        NXAJAX.post[field_name] = field_value;
                    }
                });
            }
            NXAJAX.log(NXAJAX.post);
            return;
        };
        NXAJAX.log('[ajax] ajaxRequest() - starting ajax request - [url]: ' + NXAJAX.data.url + ' [post payload]:', NXAJAX.post);
        if (NXAJAX.data.ajax_type == 'PUT') {
            NXAJAX.data.ajax_type = 'POST';
            NXAJAX.post['_method'] = 'PUT';
        }
        if (NXAJAX.data.ajax_type == 'DELETE') {
            NXAJAX.data.ajax_type = 'POST';
            NXAJAX.post['_method'] = 'DELETE';
        }

        //start ajax request
        var ajax_request = $.ajax({
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            },
            type: NXAJAX.data.ajax_type,
            url: NXAJAX.data.url,
            dataType: 'json',
            data: NXAJAX.post,
            beforeSend: function (xhr) {
                if (NXAJAX.data.progress_bar == 'show') {
                    NProgress.set(0.7);
                }
                NXAJAX.loadingAnimation('show');
                NXAJAX.annimateButton();
                NXAJAX.disableButton();
                if (obj.attr('data-on-start-submit-button') == 'disable') {
                    obj.prop('disabled', true);
                }
            },
            success: function (data) {
                var t1 = performance.now();
                NXAJAX.log('[ajax] ajaxRequest() - success - we have a response from the server ' + data);
                NXAJAX.getPayload(data);
                NXAJAX.updateRedirect();
                if (typeof NXAJAX.payload.redirect_url != 'undefined' && NXAJAX.payload.redirect_url != '') {
                    return;
                }
                NXAJAX.updateDomAttributes();
                NXAJAX.updateDomCSS();
                NXAJAX.updateDomClasses();
                NXAJAX.updateDomChainedEffects();
                NXAJAX.updateDomHTML();
                NXAJAX.updateDomVAL();
                NXAJAX.updateDomProperty();
                NXAJAX.updateMoveElement();
                NXAJAX.updateDomVisibility();
                NXAJAX.updateDomHTML('end');
                NXAJAX.updateDomState();
                NXAJAX.updateDomAction();
                NXAJAX.notification();
                NXAJAX.updateDelayedRedirect();
                if (typeof data.skip_dom_reset == 'undefined') {
                    NXAJAX.reinitialiseDom();
                }
                if (typeof data.skip_dom_tinymce == 'undefined') {
                    nxTinyMCEPlain();
                    nxTinyMCEBasic();
                    nxTinyMCELite();
                    nxTinyMCEExtended();
                    nxTinyMCEExtendedLite();
                }
                if (NXAJAX.data.progress_bar == 'show') {
                    NProgress.done();
                }
                if (obj.attr('data-on-start-submit-button') == 'disable') {
                    obj.prop('disabled', false);
                }
                if (NXAJAX.data.skip_checkboxes_reset || typeof data.skip_checkboxes_reset != 'undefined') {
                    //do nothing
                } else {
                    if (typeof NX.listCheckboxesReset !== 'undefined') {
                        NX.listCheckboxesReset();
                    }
                }
                $.each(NXAJAX.data.postrun_functions, function (index, val) {
                    if (typeof window[val] === "function") {
                        window[val]();
                    }
                });
                NXAJAX.postRunFunctions();
                if (typeof data.rerun != 'undefined' && data.rerun != '') {
                    if (data.rerun == 'updateDomAttributes') {
                        NXAJAX.log('[ajax] re-executing updateDomAttributes()');
                        NXAJAX.updateDomAttributes();
                    }
                }
                NXAJAX.tinyMCEReset();
                NXAJAX.tinyMCENewData();
                NXAJAX.updateDomBrowserUrl();
                NXAJAX.loadingAnimation('hide');
                NXAJAX.resetAnnimateButton();
                NXAJAX.resetDisableButton();
                var tx = performance.now();
                NXAJAX.log('[ajax] Complete request completed in ' + (tx - nxTime0) + 'milliseconds');
                NXAJAX.log('[ajax] Frontend part of the request completed in ' + (tx - t1) + 'milliseconds');
            },
            error: function (data, jqXHR) {
                NXAJAX.log('[ajax] ajaxRequest() - error - we have an error from the server - payload:');
                var $session_timeout = false;
                if (typeof data.status != 'undefined' && data.status == 401) {
                    NXAJAX.log('[ajax] ajaxRequest() - server error - session timeout');
                    $session_timeout = true;
                }
                if (typeof data.responseJSON != 'undefined' && typeof data.responseJSON.message != 'undefined' && (data.responseJSON.message == 'CSRF token mismatch.' || data.responseJSON.message == 'Unauthenticated.')) {
                    NXAJAX.log('[ajax] ajaxRequest() - server error - session timeout');
                    $session_timeout = true;
                }
                if ($session_timeout) {
                    if (NX.session_login_popup == 'enabled') {
                    }
                    NXAJAX.loadingAnimation('hide');
                    NProgress.done();
                    return;
                }
                if (typeof data.responseJSON != 'undefined') {
                    NXAJAX.getPayload(data.responseJSON);
                    NXAJAX.notification();
                }
                if (NXAJAX.data.progress_bar == 'show') {
                    NProgress.done();
                }
                if (obj.attr('data-on-start-submit-button') == 'disable') {
                    obj.prop('disabled', false);
                }
                NXAJAX.loadingAnimation('hide');
                NXAJAX.resetAnnimateButton();
                NXAJAX.resetDisableButton();
            }
        });
    };