<script>
	export default {
		onLaunch: function() {
			console.warn('当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！')
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 全局 CSS 变量 — 暖陶土色调 */
	:root {
		--color-primary: #C2513D;
		--color-primary-light: #E8826E;
		--color-primary-soft: rgba(194, 81, 61, 0.08);
		--color-accent: #C8963E;
		--color-accent-soft: rgba(200, 150, 62, 0.12);
		--color-bg: #FAF6F1;
		--color-bg-warm: #F5EDE4;
		--color-card: #FFFFFF;
		--color-text: #2C1810;
		--color-text-secondary: #8B7355;
		--color-text-muted: #B8A898;
		--color-border: #EDE4D8;
		--color-success: #7D9B76;
		--color-shadow: rgba(44, 24, 16, 0.06);
		--color-shadow-md: rgba(44, 24, 16, 0.1);
		--radius-sm: 12rpx;
		--radius-md: 20rpx;
		--radius-lg: 28rpx;
		--radius-xl: 36rpx;
	}

	/*每个页面公共css */
	@import '@/uni_modules/uni-scss/index.scss';
	uni-page-body{
		height: 100%;
		background-color: var(--color-bg);
	}
</style>
