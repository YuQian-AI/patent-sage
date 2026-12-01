/* WorkBuddy 云服务公共配置注入位（publicConfig）
 *
 * 用途：本页「在线体验」三个工具（检索式生成器 / 交底书初稿 / 三要素门控）
 * 通过 WorkBuddy 云端大模型对输入进行优化后输出。
 * 云服务开通后，由开通流程返回的 publicConfig 填入下方字段，例如：
 *
 * window.WORKBUDDY_PUBLIC_CONFIG = {
 *   endpoint: "<publicConfig.endpoint>",
 *   oauthRelayBaseUrl: "<publicConfig.oauthRelayBaseUrl>",
 *   publishableKey: "<publicConfig.publishableKey>",
 * };
 *
 * 注意：
 * - 禁止硬编码任何推测的端点或密钥，只填开通后真实返回的 publicConfig；
 * - 在此之前，页面会明确显示"大模型通道未开通"，并提供本地规则预览（非大模型结果）。
 */
window.WORKBUDDY_PUBLIC_CONFIG = null;
