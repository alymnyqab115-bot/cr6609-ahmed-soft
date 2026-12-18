'use strict';
'require view';
'require form';
'require fs';
'require ui';
return view.extend({
  render: function() {
    var m, s, o;
    m = new form.Map('ahmed', 'الإعدادات السريعة', 'AHMED-SOFT');
    s = m.section(form.NamedSection, 'main', 'ahmed');
    s.tab('wifi', 'الواي فاي');
    s.tab('ip', 'ip و vlan');
    o = s.taboption('wifi', form.Value, 'ssid', 'اسم الشبكة');
    o.default = 'AHMED-wifi';
    o = s.taboption('wifi', form.Value, 'key', 'كلمة مرور الشبكة', 'اتركها فاضية تكون مفتوحة');
    o.password = true;
    o = s.taboption('wifi', form.ListValue, 'mode', 'MESH / WDS');
    o.value('none', 'None');
    o.value('wds_ap', 'WDS مرسل');
    o.value('wds_sta', 'WDS مستقبل');
    o.value('mesh_ap', 'Mesh مرسل');
    o.value('mesh_sta', 'Mesh مستقبل');
    o = s.taboption('wifi', form.Value, 'wds_ssid', 'اسم البث');
    o.depends('mode', 'wds_ap'); o.depends('mode', 'wds_sta');
    o.depends('mode', 'mesh_ap'); o.depends('mode', 'mesh_sta');
    o = s.taboption('wifi', form.Value, 'wds_key', 'كلمة مرور البث');
    o.password = true;
    o.depends('mode', 'wds_ap'); o.depends('mode', 'wds_sta');
    o.depends('mode', 'mesh_ap'); o.depends('mode', 'mesh_sta');
    o = s.taboption('ip', form.Value, 'ipaddr', 'IP');
    o.datatype = 'ip4addr';
    o = s.taboption('ip', form.Value, 'netmask', 'netmask');
    o.datatype = 'ip4addr';
    o = s.taboption('ip', form.Flag, 'vlan_enable', 'تفعيل VLAN');
    o = s.taboption('ip', form.Value, 'vlan_id', 'رقم VLAN ID');
    o.datatype = 'range(1,4094)';
    o.depends('vlan_enable', '1');
    return m.render().then(function(node) {
      var btn = E('button', { 'class': 'btn cbi-button-action', 'click': function() {
        return m.save().then(function() {
          return fs.exec('/usr/sbin/ahmed-apply').then(function() {
            ui.addNotification(null, E('p', 'تم التطبيق'));
          });
        });
      }}, 'تطبيق الإعدادات');
      node.appendChild(E('div', { 'style': 'margin-top:1em' }, btn));
      return node;
    });
  }
});
