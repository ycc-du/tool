 
 
 const { ccclass } = cc._decorator;
 @ccclass
export class GameUtil {
    private m_pWinText:cc.Node = null
    private Time=0;
     private endMoney=0;
     private beginMoney=0;
 
    this.setLabelRollAni(
        this.m_pWinText,
        endMoney,
       beginMoney,
        Time,
        0.02,
        () => {
          // IsEnd = true

        //   console.log(
        //     "time==hh=====" +
        //       this.m_pMainUILayer.BigWinEffectEnd +
        //       "==uuu==" +
        //       this.m_pMainUILayer.specifiedTime,
        //   );

        //   this.m_iAddMoney = 0;
        //   this.NumSpeed == 0;
        //   // 触发得分动画结束回调
        //   if (this.m_pAniDeFen != null) {
        //     this.m_pAniDeFen.CallBackAniStart(false, false);
        //   }
        //   this.CallBackDeFenEnd();
        //   //关闭大奖动画
        //   if (this.m_pMainUILayer) {
        //     this.isPlayEndNum = false;
        //     if (!SlotBaseGameLogic.m_baseLocalInfo.base.enterFree) {
        //       this.m_iAddMoneyBeginMoney = 0;
        //     }

        //     console.log(
        //       "time=====666666=====m_iAddMoneyBeginMoney========" +
        //         JSON.stringify(this.m_iAddMoneyBeginMoney),
        //     );
        //     this.m_pMainUILayer.CallBackCoinEnd();
        //   }
        },
      );

    /**
   * 数字滚动的方法（支持调速）
   * @param label 需要改变的节点
   * @param num 最终展示的数
   * @param curNum 当前的数
   *  @param speed 滚动的速度
   * @returns endFunc 滚动借宿后事件的处理
   */
    setLabelRollAni(
        label: cc.Label,
        num: number,
        curNum: number = 0,
        time: number = 0.4,
        speed: number = 0.02,
        endFunc = null,
    ) {
    if (curNum < 0) {
      curNum = 0;
    }
    label.string = this.GetMonyString(curNum, 1);

    if (curNum != num) {
      let showaward: number = curNum;
      let count = time / speed;
      let changeVal = Math.floor((num - curNum) / count);
      let index = 0;
      console.log("setLabelRollAni", showaward, count, changeVal, curNum, num);
      cc.tween(label.node)
        .repeat(
          count,
          cc
            .tween(label.node)
            .delay(speed)
            .call(() => {
              index++;
              showaward += changeVal;
              if (showaward >= num) {
                showaward = num;
              }
              if (index >= count) showaward = num;
              let gold = this.GetMonyString(showaward, 1);
              label.string = gold;
            }),
        )
        .call(() => {
          let gold = this.GetMonyString(num, 1);
          label.string = gold;
          if (endFunc) {
            endFunc();
            this.beginMoney = num;
          }
        })
        .start();
    }
  }

   /**
   * 倒计时工具
   * @param customDuration 倒计时的时间
   * @param SlotSpeedUpIcon.GetSpeedUpMul() 速度
   * @param showPositiveSign 是否显示正号
   * @returns 格式化后的字符串
   */

    public startCountdown(customDuration) {
        if (this._isRunning) {
        // 如果已经在运行，先停止当前的
        this.stopCountdown();
        }
        if (customDuration <= 0) {
        console.warn("倒计时时长必须大于0");
        return;
        }

        this._isRunning = true;
        this._remainingTime = customDuration;
        // 使用 setInterval 每秒更新一次
        let dyTime = 1000 / SlotSpeedUpIcon.GetSpeedUpMul();
        console.log("dyTime=====" + dyTime);
        this._intervalId55 = setInterval(this._onTick.bind(this), dyTime);
    }
    
    private _onTick(): void {
        this._remainingTime--;
        if (this._remainingTime <= 0) {
            this._remainingTime = 0; // 防止显示负数
            this._onCountdownEnd();
            return;
        }
        if (this.CountLabel) {
        this.CountLabel.string = this._remainingTime + "s";
        }
    }

    /**
     * 停止倒计时
     */
    public stopCountdown(): void {
        if (this._intervalId55 !== 0) {
        clearInterval(this._intervalId55);
        this._intervalId55 = 0;
        }
        this._isRunning = false;
    }

    public _onCountdownEnd(): void {
        this.stopCountdown(); // 停止计时器
        console.log("倒计时结束！");
        //可以执行其他事件
        // this.OnClickEnterValue(1);
    }


   /**
   * 格式化货币数字显示（支持K、M、B等单位）
   * @param value 数值
   * @param formatType 格式类型（0=默认，1=逗号分隔，2=单位显示，3=原数字，4=逗号分隔）
   * @param showPositiveSign 是否显示正号
   * @returns 格式化后的字符串
   */
  static GetMonyString(
    value: number,
    formatType: number = 0,
    showPositiveSign: boolean = false
  ): string {
    let result = "";
    let absValueStr = Math.abs(value) + "";
    const units = ["", "K", "M", "B", "T", "MB", "MT"];

    // 处理正负号
    if (value >= 0) {
      if (showPositiveSign) {
        result = "+";
      }
    } else {
      result = "-";
    }

    let digitCount = absValueStr.length;
    if (
      digitCount <= 3 ||
      formatType == 3 ||
      formatType < 0 ||
      formatType > 4
    ) {
      result += absValueStr;
    } else {
      let unitIndex = Math.floor((digitCount - 1) / 3);
      let leadingDigitCount = digitCount - unitIndex * 3;
      let digits: number[] = [];
      for (let i = 0; i < digitCount; i++) {
        digits[i] = Number.parseInt(absValueStr[i]);
      }

      // 添加主要数字
      for (let j = 0; j < leadingDigitCount; j++) {
        result += digits[j];
      }

      let calculatedUnitIndex = Math.ceil((digitCount - 1) / 3);
      if (formatType == 0 || formatType == 2) {
        if (formatType == 0 && calculatedUnitIndex >= unitIndex) {
          let firstDecimalIndex = leadingDigitCount;
          let secondDecimalIndex = leadingDigitCount + 1;
          if (digitCount == 4 && digits[firstDecimalIndex] > 0) {
            result += ".";
            result += digits[firstDecimalIndex];
          } else if (digitCount > 4) {
            if (digits[secondDecimalIndex] > 0) {
              result += ".";
              result += digits[firstDecimalIndex];
              result += digits[secondDecimalIndex];
            } else if (
              digits[secondDecimalIndex] == 0 &&
              digits[firstDecimalIndex] > 0
            ) {
              result += ".";
              result += digits[firstDecimalIndex];
            } else if (
              digitCount >= 11 &&
              digits[secondDecimalIndex] == 0 &&
              digits[firstDecimalIndex] == 0
            ) {
              result += ".";
              result += 0;
            }
          }
        }
        result += units[unitIndex];
      } else if (formatType == 1 || formatType == 4) {
        let commaCount = 0;
        for (let k = leadingDigitCount; k < digitCount; k++) {
          if (commaCount % 3 == 0) {
            result += ",";
          }
          result += digits[k];
          commaCount++;
        }
      }
    }
    return result;
  }
    }


