/**
 * Yellow Wing Roasters - Pigeon Post Email Composer
 * Builds and previews Google Workspace / Gmail-ready HTML emails (New Roast, Custom Roast & Welcome to the Flock)
 * in the site's unboxed, centered .roast-minimal-vertical aesthetic.
 */
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.initPigeonPostEmailComposer = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildRoastDotsHtml(dotsCount) {
    var html = '';
    for (var i = 1; i <= 5; i++) {
      var color = i <= dotsCount ? '#1d1d1b' : '#e8e4db';
      html += '<span style="color: ' + color + '; font-size: 12px; margin: 0 2px;">&#9679;</span>';
    }
    return html;
  }

  function formatTastingNotes(notesStr) {
    if (notesStr.indexOf('·') !== -1) {
      return escapeHtml(notesStr);
    }
    return escapeHtml(notesStr).replace(/,\s*/g, ' &middot; ');
  }

  return function initPigeonPostEmailComposer(config) {
    var roasts = config.roasts;
    var customRoasts = config.customRoasts;
    var badgeColors = config.badgeColors;
    var statuses = config.statuses;
    var siteUrl = config.siteUrl;
    var siteTitle = config.siteTitle;
    var roasterEmail = config.roasterEmail;

    var modeBtns = document.querySelectorAll('.pp-mode-btn');
    var roastFieldWrap = document.getElementById('pp-roast-field-wrap');
    var customFieldWrap = document.getElementById('pp-custom-field-wrap');
    var roastSelect = document.getElementById('pp-roast-select');
    var customSelect = document.getElementById('pp-custom-select');
    var subjectInput = document.getElementById('pp-subject-input');
    var introInput = document.getElementById('pp-intro-input');
    var previewContainer = document.getElementById('pp-email-preview-container');
    var rawHtmlTextarea = document.getElementById('pp-raw-html-output');
    var copyGmailBtn = document.getElementById('pp-copy-gmail-btn');
    var copySubjectBtn = document.getElementById('pp-copy-subject-btn');
    var copyHtmlBtn = document.getElementById('pp-copy-html-btn');
    var statusMsg = document.getElementById('pp-copy-status');

    var currentMode = 'new_roast';
    var lastAutoSubject = '';

    function buildEmailData(roast, introText) {
      var justHatchedBadge = statuses.just_hatched.badge;
      var justHatchedStyle = badgeColors.just_hatched;

      var certLabel = null;
      if (roast.certification === 'fair_trade_organic') {
        certLabel = 'Fair Trade Organic';
      } else if (roast.certification === 'organic') {
        certLabel = 'Organic';
      }

      var isSingleOrigin = roast.category === 'single origin';
      var originLabel = isSingleOrigin ? 'Region' : 'Origins';
      var originValue = isSingleOrigin ? roast.region : roast.origins.join(' · ');

      var terroirParts = [];
      if (roast.elevation) {
        terroirParts.push(roast.elevation);
      }
      if (roast.processingMethod) {
        terroirParts.push(roast.processingMethod);
      }
      var terroirLabel = roast.elevation && roast.processingMethod
        ? 'Terroir'
        : (roast.elevation ? 'Elevation' : 'Processing');
      var terroirValue = terroirParts.join(' · ');

      return {
        roast: roast,
        introText: introText.trim(),
        justHatchedBadge: justHatchedBadge,
        justHatchedBg: justHatchedStyle.background,
        justHatchedColor: justHatchedStyle.color,
        certLabel: certLabel,
        originLabel: originLabel,
        originValue: originValue,
        terroirLabel: terroirLabel,
        terroirValue: terroirValue,
        tastingNotesHtml: formatTastingNotes(roast.tastingNotes),
        roastDotsHtml: buildRoastDotsHtml(roast.roastDots)
      };
    }

    function renderBrandLockupHtml() {
      return (
        '<div style="margin-bottom: 32px; text-align: center;">' +
          '<a href="' + escapeHtml(siteUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
            '<img src="' + escapeHtml(siteUrl) + '/images/audubon-feather-transparent.png" height="64" alt="' + escapeHtml(siteTitle) + '" style="height: 64px; width: auto; display: block; margin: 0 auto 10px;" />' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 16px; letter-spacing: 0.14em; text-transform: uppercase; color: #f0c838; line-height: 1.2;">' +
              'Yellow Wing' +
            '</div>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: #7a7974; margin-top: 3px;">' +
              'Roasters' +
            '</div>' +
          '</a>' +
        '</div>'
      );
    }

    function renderFooterHtml() {
      return (
        '<div style="text-align: center;">' +
          '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-style: italic; font-size: 15px; color: #7a7974; margin-bottom: 4px;">' +
            'Chirp,' +
          '</div>' +
          '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #1d1d1b; margin-bottom: 20px;">' +
            escapeHtml(siteTitle) +
          '</div>' +
          '<p style="font-size: 11px; color: #7a7974; line-height: 1.6; margin: 0 auto; max-width: 360px;">' +
            'Sent via Pigeon Post from <a href="' + escapeHtml(siteUrl) + '" style="color: #7a7974; text-decoration: underline;">yellowwingroasters.com</a>. Reply to <a href="mailto:' + escapeHtml(roasterEmail) + '" style="color: #7a7974; text-decoration: underline;">' + escapeHtml(roasterEmail) + '</a> anytime with questions or to unsubscribe.' +
          '</p>' +
        '</div>'
      );
    }

    function renderNewRoastBodyHtml(data) {
      var r = data.roast;

      var mascotCaptionHtml = '';
      if (r.mascotName) {
        mascotCaptionHtml =
          '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-top: 10px;">' +
            escapeHtml(r.mascotName) +
          '</div>';
      }

      var catText = escapeHtml(r.category) + (data.certLabel ? ' &middot; ' + escapeHtml(data.certLabel) : '');

      var subtitleHtml = '';
      if (r.subtitle) {
        subtitleHtml =
          '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #7a7974; margin-bottom: 8px;">' +
            escapeHtml(r.subtitle) +
          '</div>';
      }

      var introHtml = '';
      if (data.introText) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(data.introText).replace(/\n/g, '<br>') +
          '</p>';
      }

      var terroirMetaHtml = '';
      if (data.terroirValue) {
        terroirMetaHtml =
          '<div style="display: inline-block; vertical-align: top; padding: 8px 16px; text-align: center;">' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
              escapeHtml(data.terroirLabel) +
            '</div>' +
            '<div style="font-size: 13px; font-weight: 600; color: #1d1d1b; line-height: 1.4;">' +
              escapeHtml(data.terroirValue) +
            '</div>' +
          '</div>';
      }

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 500px; margin: 0 auto; text-align: center;">' +
            renderBrandLockupHtml() +

            '<!-- Audubon Mascot Illustration -->' +
            '<div style="margin: 0 auto 24px;">' +
              '<a href="' + escapeHtml(r.roastUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(r.mascotUrl) + '" alt="' + escapeHtml(r.title) + '" height="185" style="height: 185px; max-width: 240px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
              mascotCaptionHtml +
            '</div>' +

            '<!-- Status & Category -->' +
            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + data.justHatchedBg + '; color: ' + data.justHatchedColor + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 10px; border-radius: 0; vertical-align: middle;">' +
                escapeHtml(data.justHatchedBadge) +
              '</span>' +
              '<span style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-left: 8px; vertical-align: middle;">' +
                catText +
              '</span>' +
            '</div>' +

            '<!-- Roast Title & Subtitle -->' +
            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              escapeHtml(r.title) +
            '</h1>' +
            subtitleHtml +

            '<!-- Descriptor & Tasting Notes -->' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 14px; color: #1d1d1b; margin: 10px 0 4px;">' +
              escapeHtml(r.descriptor) +
            '</div>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-style: italic; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 18px; max-width: 400px;">' +
              data.tastingNotesHtml +
            '</div>' +

            '<!-- Roast Level Dots & Name -->' +
            '<div style="margin: 0 auto 28px;">' +
              '<div style="letter-spacing: 3px; font-size: 12px; line-height: 1;">' +
                data.roastDotsHtml +
              '</div>' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 10px; color: #7a7974; letter-spacing: 0.12em; text-transform: uppercase; margin-top: 6px;">' +
                escapeHtml(r.roastLevelName) +
              '</div>' +
            '</div>' +

            introHtml +

            '<!-- Roast Description -->' +
            '<p style="max-width: 420px; margin: 0 auto 32px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              escapeHtml(r.description) +
            '</p>' +

            '<!-- Unboxed Metadata Row -->' +
            '<div style="max-width: 460px; margin: 0 auto 34px; text-align: center;">' +
              '<div style="display: inline-block; vertical-align: top; padding: 8px 16px; text-align: center;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
                  escapeHtml(data.originLabel) +
                '</div>' +
                '<div style="font-size: 13px; font-weight: 600; color: #1d1d1b; line-height: 1.4;">' +
                  escapeHtml(data.originValue) +
                '</div>' +
              '</div>' +
              terroirMetaHtml +
              '<div style="display: inline-block; vertical-align: top; padding: 8px 16px; text-align: center;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
                  'Recommended Brew' +
                '</div>' +
                '<div style="font-size: 13px; font-weight: 600; color: #1d1d1b; line-height: 1.4;">' +
                  escapeHtml(r.brewingMethod) +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- Primary Pill CTA -->' +
            '<div style="margin-bottom: 40px;">' +
              '<a href="' + escapeHtml(r.roastUrl) + '" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Explore ' + escapeHtml(r.title) + ' &rarr;' +
              '</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderCustomRoastBodyHtml(customItem, introText) {
      var justHatchedBadge = statuses.just_hatched.badge;
      var justHatchedStyle = badgeColors.just_hatched;
      var trimmedIntro = introText.trim();

      var introHtml = '';
      if (trimmedIntro) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(trimmedIntro).replace(/\n/g, '<br>') +
          '</p>';
      }

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 500px; margin: 0 auto; text-align: center;">' +
            renderBrandLockupHtml() +

            '<!-- Audubon Mascot Illustration -->' +
            '<div style="margin: 0 auto 24px;">' +
              '<a href="' + escapeHtml(customItem.customUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(customItem.mascotUrl) + '" alt="' + escapeHtml(customItem.title) + '" height="185" style="height: 185px; max-width: 240px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<!-- Status & Category -->' +
            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + justHatchedStyle.background + '; color: ' + justHatchedStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 10px; border-radius: 0; vertical-align: middle;">' +
                escapeHtml(justHatchedBadge) +
              '</span>' +
              '<span style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-left: 8px; vertical-align: middle;">' +
                escapeHtml(customItem.category) +
              '</span>' +
            '</div>' +

            '<!-- Custom Offering Title -->' +
            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 32px; font-weight: 300; color: #1d1d1b; line-height: 1.12; letter-spacing: -0.02em; margin: 0 0 10px;">' +
              escapeHtml(customItem.title) +
            '</h1>' +

            '<!-- Italic Tagline (overlay_notes) -->' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-style: italic; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px; max-width: 400px;">' +
              escapeHtml(customItem.overlayNotes) +
            '</div>' +

            introHtml +

            '<!-- Editorial Intro Description -->' +
            '<p style="max-width: 420px; margin: 0 auto 34px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              escapeHtml(customItem.intro) +
            '</p>' +

            '<!-- Primary Pill CTA -->' +
            '<div style="margin-bottom: 40px;">' +
              '<a href="' + escapeHtml(customItem.customUrl) + '" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Explore ' + escapeHtml(customItem.title.replace('BYOB — ', '')) + ' &rarr;' +
              '</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderWelcomeBodyHtml(introText) {
      var trimmedIntro = introText.trim();
      var introHtml = '';
      if (trimmedIntro) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(trimmedIntro).replace(/\n/g, '<br>') +
          '</p>';
      }

      var badgeStyle = badgeColors.best_seller;

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 500px; margin: 0 auto; text-align: center;">' +
            renderBrandLockupHtml() +

            '<!-- Audubon Pigeon Post Illustration -->' +
            '<div style="margin: 0 auto 22px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(siteUrl) + '/images/audubon-pigeon-post-transparent.png" alt="Pigeon Post — ' + escapeHtml(siteTitle) + '" height="175" style="height: 175px; max-width: 230px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<!-- Welcome Pill -->' +
            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + badgeStyle.background + '; color: ' + badgeStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 0;">' +
                'Welcome to the Flock' +
              '</span>' +
            '</div>' +

            '<!-- Title & Subtitle -->' +
            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              'Pigeon Post' +
            '</h1>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-style: italic; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px;">' +
              'Stay in the Loop' +
            '</div>' +

            introHtml +

            '<!-- Main Welcome Copy -->' +
            '<p style="max-width: 420px; margin: 0 auto 30px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              'Thanks for joining our small-batch roastery dispatch. Every bag we offer is roasted fresh to order, and you\'re now first in line to hear when new single-origin lots, seasonal blends, and fresh restocks land in the roost.' +
            '</p>' +

            '<!-- Unboxed Three Pillars -->' +
            '<div style="max-width: 480px; margin: 0 auto 34px; text-align: center;">' +
              '<div style="display: inline-block; vertical-align: top; width: 135px; padding: 8px 10px; text-align: center;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
                  'Just Hatched' +
                '</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'New micro-lots &amp; signature blends' +
                '</div>' +
              '</div>' +
              '<div style="display: inline-block; vertical-align: top; width: 135px; padding: 8px 10px; text-align: center;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
                  'Seasonals' +
                '</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'Limited-run holiday &amp; seasonal roasts' +
                '</div>' +
              '</div>' +
              '<div style="display: inline-block; vertical-align: top; width: 135px; padding: 8px 10px; text-align: center;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">' +
                  'Restocks' +
                '</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'Fresh harvests &amp; rotating lots' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- Primary Pill CTA -->' +
            '<div style="margin-bottom: 24px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Browse All Roasts &rarr;' +
              '</a>' +
            '</div>' +

            '<!-- Minimal Dot-Separated Explore Links -->' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #7a7974; margin-bottom: 40px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/quiz/" target="_blank" rel="noopener noreferrer" style="color: #1d1d1b; text-decoration: none;">Coffee Quiz</a>' +
              '<span style="color: #ccc; margin: 0 8px;">&middot;</span>' +
              '<a href="' + escapeHtml(siteUrl) + '/flights/" target="_blank" rel="noopener noreferrer" style="color: #1d1d1b; text-decoration: none;">Sample Flights</a>' +
              '<span style="color: #ccc; margin: 0 8px;">&middot;</span>' +
              '<a href="' + escapeHtml(siteUrl) + '/subscriptions/" target="_blank" rel="noopener noreferrer" style="color: #1d1d1b; text-decoration: none;">Subscriptions</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderHolidayGiftsBodyHtml(introText) {
      var introHtml = '';
      if (introText && introText.trim()) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(introText.trim()).replace(/\n/g, '<br>') +
          '</p>';
      }

      var badgeStyle = badgeColors.just_hatched;

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 520px; margin: 0 auto;">' +
            renderBrandLockupHtml() +

            '<div style="margin: 0 auto 22px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/gift/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(siteUrl) + '/images/audubon-cardinal-transparent.png" height="190" alt="Holiday Gifts — ' + escapeHtml(siteTitle) + '" style="height: 190px; max-width: 240px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + badgeStyle.background + '; color: ' + badgeStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 0;">' +
                'Holiday Dispatch' +
              '</span>' +
            '</div>' +

            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              'A Gift for Every Morning' +
            '</h1>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px;">' +
              'Yellow Wing Digital Gift Cards' +
            '</div>' +

            introHtml +

            '<p style="max-width: 420px; margin: 0 auto 30px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              'Wishing you and yours a warm, restful holiday season! If you\'re looking for an easy gift, share a fresh cup without guessing their roast or grind—our digital gift cards arrive straight in their inbox with a personal note from you.' +
            '</p>' +

            '<div style="border-top: 1px solid #e8e4db; border-bottom: 1px solid #e8e4db; max-width: 420px; margin: 0 auto 32px; padding: 20px 0; text-align: left;">' +
              '<div style="margin-bottom: 14px;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">Instant Delivery</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'Delivered directly to their inbox with your custom message—no shipping cutoffs or wrapping required.' +
                '</div>' +
              '</div>' +
              '<div style="margin-bottom: 14px;">' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">Their Choice of Coffee</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'Redeemable at checkout on any small-batch roast, tasting flight, or custom blend—their bag size, their grind.' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a7974; margin-bottom: 4px;">Delivered Free Locally</div>' +
                '<div style="font-size: 13px; color: #1d1d1b; line-height: 1.45;">' +
                  'Whenever they\'re ready to redeem, their coffee is roasted fresh to order and delivered free.' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div style="margin-bottom: 24px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/gift/" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Send a Gift Card &rarr;' +
              '</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderWelcome5BodyHtml(introText) {
      var introHtml = '';
      if (introText && introText.trim()) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(introText.trim()).replace(/\n/g, '<br>') +
          '</p>';
      }

      var badgeStyle = badgeColors.just_hatched;

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 520px; margin: 0 auto;">' +
            renderBrandLockupHtml() +

            '<div style="margin: 0 auto 22px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/?code=WELCOME5" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(siteUrl) + '/images/audubon-pigeon-post-transparent.png" height="175" alt="Thank You — ' + escapeHtml(siteTitle) + '" style="height: 175px; max-width: 230px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + badgeStyle.background + '; color: ' + badgeStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 0;">' +
                'First Order Thank You' +
              '</span>' +
            '</div>' +

            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              'Enjoy $5 Off Your Next Bag' +
            '</h1>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px;">' +
              'Thanks for Trying ' + escapeHtml(siteTitle) +
            '</div>' +

            introHtml +

            '<p style="max-width: 420px; margin: 0 auto 26px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              'Thank you for placing your first order with us! We hope you\'re loving your coffee. Whenever you\'re ready for your next roast, take $5 off with the code below.' +
            '</p>' +

            '<div style="background-color: #f6f3ef; border: 1px solid #e8e4db; max-width: 360px; margin: 0 auto 28px; padding: 20px 24px; border-radius: 0;">' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #7a7974; margin-bottom: 8px;">Promo Code &mdash; $5 Off</div>' +
              '<div style="font-family: \'SF Mono\', Menlo, Monaco, Consolas, monospace; font-size: 22px; font-weight: 600; letter-spacing: 0.14em; color: #1d1d1b;">WELCOME5</div>' +
            '</div>' +

            '<div style="margin-bottom: 24px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/?code=WELCOME5" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Shop with WELCOME5 &rarr;' +
              '</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderHolidayPromoBodyHtml(introText) {
      var introHtml = '';
      if (introText && introText.trim()) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(introText.trim()).replace(/\n/g, '<br>') +
          '</p>';
      }

      var badgeStyle = badgeColors.just_hatched;

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 520px; margin: 0 auto;">' +
            renderBrandLockupHtml() +

            '<div style="margin: 0 auto 22px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(siteUrl) + '/images/audubon-cardinal-transparent.png" height="190" alt="Holiday Promo — ' + escapeHtml(siteTitle) + '" style="height: 190px; max-width: 240px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + badgeStyle.background + '; color: ' + badgeStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 0;">' +
                'Holiday Promo' +
              '</span>' +
            '</div>' +

            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              'Holiday Coffee Savings' +
            '</h1>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px;">' +
              'Freshly Roasted Small-Batch Coffee' +
            '</div>' +

            introHtml +

            '<p style="max-width: 420px; margin: 0 auto 26px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              'Stock up for cozy mornings or share a bag with someone special. Enter the promo code below at checkout on any coffee order.' +
            '</p>' +

            '<div style="background-color: #f6f3ef; border: 1px solid #e8e4db; max-width: 360px; margin: 0 auto 28px; padding: 20px 24px; border-radius: 0;">' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #7a7974; margin-bottom: 8px;">Promo Code &mdash; $5 Off</div>' +
              '<div style="font-family: \'SF Mono\', Menlo, Monaco, Consolas, monospace; font-size: 22px; font-weight: 600; letter-spacing: 0.14em; color: #1d1d1b;">HOLIDAYS-2026</div>' +
            '</div>' +

            '<div style="margin-bottom: 24px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/?code=HOLIDAYS-2026" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 0;">' +
                'Shop with HOLIDAYS-2026 &rarr;' +
              '</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderHappyHolidaysBodyHtml(introText) {
      var introHtml = '';
      if (introText && introText.trim()) {
        introHtml =
          '<p style="max-width: 420px; margin: 0 auto 16px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
            escapeHtml(introText.trim()).replace(/\n/g, '<br>') +
          '</p>';
      }

      var badgeStyle = badgeColors.just_hatched;

      return (
        '<div style="background-color: #fcfbfa; padding: 40px 20px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1d1d1b; text-align: center;">' +
          '<div style="max-width: 520px; margin: 0 auto;">' +
            renderBrandLockupHtml() +

            '<div style="margin: 0 auto 22px;">' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/?code=HOLIDAYS-2026" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">' +
                '<img src="' + escapeHtml(siteUrl) + '/images/audubon-cardinal-transparent.png" height="190" alt="Happy Holidays — ' + escapeHtml(siteTitle) + '" style="height: 190px; max-width: 240px; width: auto; display: block; margin: 0 auto;" />' +
              '</a>' +
            '</div>' +

            '<div style="margin-bottom: 10px;">' +
              '<span style="display: inline-block; background-color: ' + badgeStyle.background + '; color: ' + badgeStyle.color + '; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 600; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 0;">' +
                'Holiday Dispatch' +
              '</span>' +
            '</div>' +

            '<h1 style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 34px; font-weight: 300; color: #1d1d1b; line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 6px;">' +
              'Happy Holidays' +
            '</h1>' +
            '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; color: #7a7974; line-height: 1.55; margin: 0 auto 24px;">' +
              'Treat Yourself or Gift a Fresh Cup' +
            '</div>' +

            introHtml +

            '<p style="max-width: 420px; margin: 0 auto 26px; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.75; color: #1d1d1b;">' +
              'Wishing you and yours a warm, restful holiday season filled with good company and great coffee. If you\'d like to treat yourself or share a cup, use our seasonal promo code below or send a digital gift card straight to someone\'s inbox.' +
            '</p>' +

            '<!-- Stacked Gmail-Safe Promo & Gift Card Boxes -->' +
            '<div style="background-color: #f6f3ef; border: 1px solid #e8e4db; max-width: 420px; margin: 0 auto 16px; padding: 20px 22px; text-align: center;">' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #7a7974; margin-bottom: 8px;">For Yourself &mdash; $5 Off</div>' +
              '<div style="font-family: \'SF Mono\', Menlo, Monaco, Consolas, monospace; font-size: 20px; font-weight: 600; letter-spacing: 0.12em; color: #1d1d1b; margin-bottom: 8px;">HOLIDAYS-2026</div>' +
              '<div style="font-size: 13px; color: #7a7974; line-height: 1.5; margin-bottom: 16px;">' +
                'Enter at checkout for $5 off any small-batch roast, tasting flight, or custom blend.' +
              '</div>' +
              '<a href="' + escapeHtml(siteUrl) + '/shop/?code=HOLIDAYS-2026" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 12px 24px;">Shop Coffees &rarr;</a>' +
            '</div>' +

            '<div style="background-color: #f6f3ef; border: 1px solid #e8e4db; max-width: 420px; margin: 0 auto 28px; padding: 20px 22px; text-align: center;">' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #7a7974; margin-bottom: 8px;">For Someone Else</div>' +
              '<div style="font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-size: 18px; font-weight: 500; color: #1d1d1b; margin-bottom: 8px;">Digital Gift Card</div>' +
              '<div style="font-size: 13px; color: #7a7974; line-height: 1.5; margin-bottom: 16px;">' +
                'Sent straight to their inbox—let them pick their roast, bag size, and grind.' +
              '</div>' +
              '<a href="' + escapeHtml(siteUrl) + '/gift/" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #1d1d1b; color: #ffffff !important; font-family: \'Figtree\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; padding: 12px 24px;">Send a Gift Card &rarr;</a>' +
            '</div>' +

            renderFooterHtml() +
          '</div>' +
        '</div>'
      );
    }

    function renderFullHtmlDocument(bodyHtml, subjectText) {
      return (
        '<!DOCTYPE html>\n' +
        '<html>\n' +
        '  <head>\n' +
        '    <meta charset="utf-8">\n' +
        '    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
        '    <title>' + escapeHtml(subjectText) + '</title>\n' +
        '    <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&display=swap" rel="stylesheet">\n' +
        '  </head>\n' +
        '  <body style="margin: 0; padding: 0; background-color: #fcfbfa;">\n' +
        '    ' + bodyHtml + '\n' +
        '  </body>\n' +
        '</html>'
      );
    }

    function renderNewRoastPlainText(data) {
      var r = data.roast;
      var lines = [
        data.justHatchedBadge.toUpperCase() + ' · ' + r.category.toUpperCase(),
        r.title + (r.subtitle ? ' — ' + r.subtitle : ''),
        r.descriptor + ' (' + r.tastingNotes + ')',
        'Roast Level: ' + r.roastLevelName,
        ''
      ];
      if (data.introText) {
        lines.push(data.introText, '');
      }
      lines.push(
        r.description,
        '',
        data.originLabel + ': ' + data.originValue
      );
      if (data.terroirValue) {
        lines.push(data.terroirLabel + ': ' + data.terroirValue);
      }
      lines.push(
        'Recommended Brew: ' + r.brewingMethod,
        '',
        'Explore ' + r.title + ': ' + r.roastUrl,
        '',
        'Chirp,',
        siteTitle
      );
      return lines.join('\n');
    }

    function renderCustomRoastPlainText(customItem, introText) {
      var trimmedIntro = introText.trim();
      var lines = [
        statuses.just_hatched.badge.toUpperCase() + ' · ' + customItem.category.toUpperCase(),
        customItem.title,
        customItem.overlayNotes,
        ''
      ];
      if (trimmedIntro) {
        lines.push(trimmedIntro, '');
      }
      lines.push(
        customItem.intro,
        '',
        'Explore ' + customItem.title.replace('BYOB — ', '') + ': ' + customItem.customUrl,
        '',
        'Chirp,',
        siteTitle
      );
      return lines.join('\n');
    }

    function renderWelcomePlainText(introText) {
      var trimmedIntro = introText.trim();
      var lines = [
        'WELCOME TO THE FLOCK — ' + siteTitle.toUpperCase(),
        'Pigeon Post · Stay in the Loop',
        ''
      ];
      if (trimmedIntro) {
        lines.push(trimmedIntro, '');
      }
      lines.push(
        'Thanks for joining our small-batch roastery dispatch. Every bag we offer is roasted fresh to order, and you\'re now first in line to hear when new single-origin lots, seasonal blends, and fresh restocks land in the roost.',
        '',
        '- Just Hatched: New micro-lots & signature blends',
        '- Seasonals: Limited-run holiday & seasonal roasts',
        '- Restocks: Fresh harvests & rotating lots',
        '',
        'Browse All Roasts: ' + siteUrl + '/shop/',
        'Coffee Quiz: ' + siteUrl + '/quiz/ · Sample Flights: ' + siteUrl + '/flights/ · Subscriptions: ' + siteUrl + '/subscriptions/',
        '',
        'Chirp,',
        siteTitle
      );
      return lines.join('\n');
    }

    function renderHolidayGiftsPlainText(introText) {
      var lines = ['HOLIDAY DISPATCH — A GIFT FOR EVERY MORNING', ''];
      if (introText && introText.trim()) {
        lines.push(introText.trim(), '');
      }
      lines.push(
        "Wishing you and yours a warm, restful holiday season! If you're looking for an easy gift, share a fresh cup without guessing their roast or grind—our digital gift cards arrive straight in their inbox with a personal note from you.",
        '',
        '- Instant Delivery: Delivered directly to their inbox with your custom message.',
        '- Their Choice of Coffee: Redeemable on any small-batch roast, tasting flight, or custom blend.',
        '- Delivered Free Locally: Roasted fresh to order whenever they are ready to redeem.',
        '',
        'Send a Gift Card: ' + siteUrl + '/gift/',
        '',
        'Chirp,',
        siteTitle,
        siteUrl + ' | ' + roasterEmail
      );
      return lines.join('\n');
    }

    function renderWelcome5PlainText(introText) {
      var lines = ['FIRST ORDER THANK YOU — ENJOY $5 OFF YOUR NEXT BAG', ''];
      if (introText && introText.trim()) {
        lines.push(introText.trim(), '');
      }
      lines.push(
        "Thank you for placing your first order with us! We hope you're loving your coffee. Whenever you're ready for your next roast, take $5 off with the code below.",
        '',
        'Promo Code ($5 Off): WELCOME5',
        '',
        'Shop with WELCOME5: ' + siteUrl + '/shop/?code=WELCOME5',
        '',
        'Chirp,',
        siteTitle,
        siteUrl + ' | ' + roasterEmail
      );
      return lines.join('\n');
    }

    function renderHolidayPromoPlainText(introText) {
      var lines = ['HOLIDAY PROMO — HOLIDAY COFFEE SAVINGS', ''];
      if (introText && introText.trim()) {
        lines.push(introText.trim(), '');
      }
      lines.push(
        'Stock up for cozy mornings or share a bag with someone special. Enter the promo code below at checkout on any coffee order.',
        '',
        'Promo Code ($5 Off): HOLIDAYS-2026',
        '',
        'Shop with HOLIDAYS-2026: ' + siteUrl + '/shop/?code=HOLIDAYS-2026',
        '',
        'Chirp,',
        siteTitle,
        siteUrl + ' | ' + roasterEmail
      );
      return lines.join('\n');
    }

    function renderHappyHolidaysPlainText(introText) {
      var lines = ['HAPPY HOLIDAYS FROM YELLOW WING ROASTERS', ''];
      if (introText && introText.trim()) {
        lines.push(introText.trim(), '');
      }
      lines.push(
        "Wishing you and yours a warm, restful holiday season filled with good company and great coffee. If you'd like to treat yourself or share a cup, use our seasonal promo code below or send a digital gift card straight to someone's inbox.",
        '',
        'For Yourself — $5 Off Promo Code: HOLIDAYS-2026',
        'Enter at checkout for $5 off any small-batch roast, tasting flight, or custom blend.',
        'Shop with HOLIDAYS-2026: ' + siteUrl + '/shop/?code=HOLIDAYS-2026',
        '',
        'For Someone Else — Digital Gift Cards',
        'Send a Gift Card: ' + siteUrl + '/gift/',
        '',
        'Chirp,',
        siteTitle,
        siteUrl + ' | ' + roasterEmail
      );
      return lines.join('\n');
    }

    function showStatus(msg) {
      statusMsg.textContent = msg;
      setTimeout(function () {
        if (statusMsg.textContent === msg) {
          statusMsg.textContent = '';
        }
      }, 3000);
    }

    function buildCurrentOutput() {
      if (currentMode === 'happy_holidays') {
        return {
          defaultSubject: 'Happy Holidays from ' + siteTitle,
          bodyHtml: renderHappyHolidaysBodyHtml(introInput.value),
          plainText: renderHappyHolidaysPlainText(introInput.value)
        };
      }

      if (currentMode === 'holiday_promo') {
        return {
          defaultSubject: 'Happy Holidays from ' + siteTitle,
          bodyHtml: renderHolidayPromoBodyHtml(introInput.value),
          plainText: renderHolidayPromoPlainText(introInput.value)
        };
      }

      if (currentMode === 'holiday_gifts') {
        return {
          defaultSubject: 'Happy Holidays from ' + siteTitle,
          bodyHtml: renderHolidayGiftsBodyHtml(introInput.value),
          plainText: renderHolidayGiftsPlainText(introInput.value)
        };
      }

      if (currentMode === 'welcome5') {
        return {
          defaultSubject: 'Thank you for your first order — $5 off with WELCOME5',
          bodyHtml: renderWelcome5BodyHtml(introInput.value),
          plainText: renderWelcome5PlainText(introInput.value)
        };
      }

      if (currentMode === 'welcome') {
        var welcomeBody = renderWelcomeBodyHtml(introInput.value);
        return {
          defaultSubject: 'Welcome to Pigeon Post — ' + siteTitle,
          bodyHtml: welcomeBody,
          plainText: renderWelcomePlainText(introInput.value)
        };
      }

      if (currentMode === 'custom_roast') {
        var customSlug = customSelect.value;
        var customItem = customRoasts[customSlug];
        return {
          defaultSubject: statuses.just_hatched.badge + ': ' + customItem.title + ' — ' + siteTitle,
          bodyHtml: renderCustomRoastBodyHtml(customItem, introInput.value),
          plainText: renderCustomRoastPlainText(customItem, introInput.value)
        };
      }

      var slug = roastSelect.value;
      var roast = roasts[slug];
      var emailData = buildEmailData(roast, introInput.value);
      return {
        defaultSubject: statuses.just_hatched.badge + ': ' + roast.title + ' — ' + siteTitle,
        bodyHtml: renderNewRoastBodyHtml(emailData),
        plainText: renderNewRoastPlainText(emailData)
      };
    }

    function updateComposer() {
      roastFieldWrap.style.display = currentMode === 'new_roast' ? 'block' : 'none';
      customFieldWrap.style.display = currentMode === 'custom_roast' ? 'block' : 'none';
      var out = buildCurrentOutput();

      if (!subjectInput.value || subjectInput.value === lastAutoSubject) {
        subjectInput.value = out.defaultSubject;
        lastAutoSubject = out.defaultSubject;
      }

      var fullHtml = renderFullHtmlDocument(out.bodyHtml, subjectInput.value);
      previewContainer.innerHTML = out.bodyHtml;
      rawHtmlTextarea.value = fullHtml;
    }

    Array.prototype.forEach.call(modeBtns, function (btn) {
      btn.addEventListener('click', function () {
        var nextMode = btn.getAttribute('data-mode');
        if (nextMode === currentMode) return;
        currentMode = nextMode;

        Array.prototype.forEach.call(modeBtns, function (b) {
          var isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-checked', isActive ? 'true' : 'false');
        });

        updateComposer();
      });
    });

    roastSelect.addEventListener('change', updateComposer);
    customSelect.addEventListener('change', updateComposer);
    introInput.addEventListener('input', updateComposer);
    subjectInput.addEventListener('input', function () {
      var out = buildCurrentOutput();
      rawHtmlTextarea.value = renderFullHtmlDocument(out.bodyHtml, subjectInput.value);
    });

    function copyPreviewSelectionFallback() {
      var range = document.createRange();
      range.selectNodeContents(previewContainer);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      var ok = document.execCommand('copy');
      sel.removeAllRanges();
      return ok;
    }

    copyGmailBtn.addEventListener('click', function () {
      var out = buildCurrentOutput();
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.write === 'function') {
        var htmlBlob = new Blob([out.bodyHtml], { type: 'text/html' });
        var textBlob = new Blob([out.plainText], { type: 'text/plain' });
        var item = new ClipboardItem({
          'text/html': htmlBlob,
          'text/plain': textBlob
        });

        navigator.clipboard.write([item]).then(function () {
          showStatus('✓ Copied formatted email! Paste directly (Cmd+V) into your Gmail Compose window.');
        }).catch(function (err) {
          if (copyPreviewSelectionFallback()) {
            showStatus('✓ Copied formatted email! Paste directly (Cmd+V) into your Gmail Compose window.');
          } else {
            console.error('Failed to copy rich HTML to clipboard:', err);
            showStatus('Clipboard copy failed — see console for details.');
          }
        });
      } else if (copyPreviewSelectionFallback()) {
        showStatus('✓ Copied formatted email! Paste directly (Cmd+V) into your Gmail Compose window.');
      } else {
        showStatus('Clipboard copy failed — try selecting the preview and pressing Cmd+C.');
      }
    });

    copySubjectBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(subjectInput.value).then(function () {
        showStatus('✓ Copied subject line to clipboard!');
      }).catch(function (err) {
        console.error('Failed to copy subject line:', err);
      });
    });

    copyHtmlBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(rawHtmlTextarea.value).then(function () {
        showStatus('✓ Copied raw HTML source to clipboard!');
      }).catch(function (err) {
        console.error('Failed to copy raw HTML:', err);
      });
    });

    updateComposer();
  };
});
