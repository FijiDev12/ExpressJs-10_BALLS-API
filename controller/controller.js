const { 
serv_GameDetails,
serv_PlayerRegistration,
serv_LoginPLayer,
serv_PlayerLoginSession,
serv_userAdminRegistration,
serv_allUser,
serv_adminupdatedetails,
serv_adminuserdelete,
serv_adminLogin,
serv_adminLoginSession,
serv_inscreategames,
serv_insclosegames,
serv_insdealinggames,
serv_insdrawgames,
serv_inscancelgames,
serv_getallgamesjournal,
serv_gamesjournalselball,
serv_summarywinningplayer,
serv_insroundsviewer,
serv_getselroundsviewer,
serv_playersJournalins,
serv_selplayersjournalbyround,
serv_betjournalselbyround,
serv_playersjournalselsummarypergamesa,
serv_playersjournalsel,
serv_insertoperator,
serv_seloperatorlist,
serv_insiscashincashtransc,
serv_inscashierregistration,
serv_selcashierlisting,
serv_inscashierlogin,
serv_inscashierloginbysession,
serv_gamesjournaldrawtwo,
serv_cashieractivestatus,
serv_cashierupdprofiledetails,
serv_cashierupdprofilepassword,
serv_insagentregistration,
serv_selaffiliateslisting,
serv_agentupdprofiledetails,
serv_agentupdprofilepassword,
serv_agentactivestatus,
serv_selplayerbyaffialitecode,
serv_updplayerpassword,
serv_updplayerprofiledetails,
serv_cashierreporttransaction,
serv_playerwalletbalance,
serv_insaffiliatelogin,
serv_selaffiliateloginbysession, 
serv_updsidebetoddeven,
serv_getplayersdetailsbydaterange,
serv_getagentcommission,
serv_getsubagentbyma,
serv_getplayerselbyaffiliate


} = require('../services/services');

module.exports = {
    //Get Games_SEL
    cont_GameDetails : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_GameDetails(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Player Registration
    cont_PlayerRegistration : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_PlayerRegistration(data , (error, result) => {
                console.log("result", result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},

    //Player Login
    cont_LoginPLayer : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_LoginPLayer(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Player Login Session
    cont_LoginPLayerSession : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_PlayerLoginSession(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin Registration
    cont_userAdminRegistration : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_userAdminRegistration(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin Listing
    cont_allUser : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_allUser(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin UPD
    cont_adminupdatedetails : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_adminupdatedetails(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin DELETE
    cont_adminuserdelete : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_adminuserdelete(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin Login
    cont_adminLogin : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_adminLogin(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Admin Login Session
    cont_adminLoginSession : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_adminLoginSession(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Open Bet
    cont_inscreategames : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_inscreategames(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Close Bet
    cont_insclosegames : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insclosegames(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Dealing Bet
    cont_insdealinggames : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insdealinggames(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Draw Bet
    cont_insdrawgames : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insdrawgames(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //Cancel Bet
    cont_inscancelgames : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_inscancelgames(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL GAMES
    cont_getallgamesjournal : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getallgamesjournal(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL gamesJournal Ball bet
    cont_gamesjournalselball : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_gamesjournalselball(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL WinningPlayer
    cont_summarywinningplayer : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_summarywinningplayer(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS rounds viewer
    cont_insroundsviewer : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insroundsviewer(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL rounds viewer
    cont_getselroundsviewer : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getselroundsviewer(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS Player Journal
    cont_playersJournalins : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_playersJournalins(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL player journal by round
    cont_selplayersjournalbyround : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_selplayersjournalbyround(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL Bet journal by round
    cont_betjournalselbyround : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_betjournalselbyround(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL SEL Players Journal Summary 
    cont_playersjournalselsummarypergamesa : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_playersjournalselsummarypergamesa(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL Players Journal
    cont_playersjournalsel : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        //console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_playersjournalsel(data , (error, result) => {
                //console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS Operator
    cont_insertoperator : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insertoperator(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL Operator
    cont_seloperatorlist : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_seloperatorlist(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS CASH IN?
    cont_insiscashincashtransc : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insiscashincashtransc(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS CASHIER?
    cont_inscashierregistration : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_inscashierregistration(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL CASHIER?
    cont_selcashierlisting : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_selcashierlisting(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS CASHIER LOGIN
    cont_inscashierlogin : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_inscashierlogin(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL CASHIER LOGIN BY SESSION
    cont_inscashierloginbysession : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_inscashierloginbysession(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS GAME DRAW VERSION 2
    cont_gamesjournaldrawtwo : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_gamesjournaldrawtwo(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD CASHIER STATUS
    cont_cashieractivestatus : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_cashieractivestatus(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD CASHIER DETAILS
    cont_cashierupdprofiledetails : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_cashierupdprofiledetails(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD CASHIER PASSWORD
    cont_cashierupdprofilepassword : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_cashierupdprofilepassword(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS AGENT
    cont_insagentregistration : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insagentregistration(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL AGENT
    cont_selaffiliateslisting : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_selaffiliateslisting(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD AGENT DETAILS
    cont_agentupdprofiledetails : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_agentupdprofiledetails(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD AGENT PASSWORD
    cont_agentupdprofilepassword : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_agentupdprofilepassword(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD AGENT STATUS
    cont_agentactivestatus : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_agentactivestatus(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL PLAYER
    cont_selplayerbyaffialitecode : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_selplayerbyaffialitecode(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD PLAYER PASSWORD
    cont_updplayerpassword : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_updplayerpassword(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD PLAYER PASSWORD
    cont_updplayerprofiledetails : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_updplayerprofiledetails(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},

    //SEL CASH TRANS
    cont_cashierreporttransaction : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_cashierreporttransaction(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL PLAYER WALLET DETAILS
    cont_playerwalletbalance : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_playerwalletbalance(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //INS LOGIN AGENT
    cont_insaffiliatelogin : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_insaffiliatelogin(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //SEL LOGIN SESSION AGENT
    cont_selaffiliateloginbysession : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_selaffiliateloginbysession(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //UPD WINNINGS ODD/EVEN
    cont_updsidebetoddeven : (req, res) => {
        const data = req.body
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_updsidebetoddeven(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //GET PLAYERJOURNAL BY DATE
    cont_getplayersdetailsbydaterange : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getplayersdetailsbydaterange(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //GET AGENT COMMISSION
    cont_getagentcommission : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getagentcommission(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


    //GET SUB AGENT BY MA
    cont_getsubagentbyma : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getsubagentbyma(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},

    //GET PLAYER BY AGENT
    cont_getplayerselbyaffiliate : (req, res) => {
        const data = req.query
        const value = "528LCQW2IF6W0QcFk6Ip";
        var x_a_s = req.header('x-auth');
        // console.log(req.header('x-auth'));
        if (x_a_s == value){
            serv_getplayerselbyaffiliate(data , (error, result) => {
                // console.log(result)
                if (error){
                    return res.status(500).json({
                        success: 0,
                        message: error
                    })
                }
            return res.status(200).json({
                success: 1,
                message: 'success',
                data : result[0]
                })
            })
        } else {
            res.status(401).json({
                "responseCode" : 401,
                "responseStatus" : "Authentication Failes"
            });
            return;
        }},


}